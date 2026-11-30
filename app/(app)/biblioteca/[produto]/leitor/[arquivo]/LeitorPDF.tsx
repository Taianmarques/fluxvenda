"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Expand, Loader2, Minimize, Minus, Plus, RotateCcw } from "lucide-react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

// Leitor de PDF da área de membros (pdf.js, build legacy para celulares mais antigos). Tela cheia
// por cima do app, páginas desenhadas só quando chegam perto da tela, zoom, página atual, tela
// cheia, download e "continuar de onde parei" (página guardada neste navegador).

const WORKER = "/pdfjs/pdf.worker-5.4.296.min.mjs";
const ZOOMS = [0.75, 1, 1.25, 1.5, 2, 2.5];
const LARGURA_MAX = 900; // largura máxima da página com zoom 100%

type Tamanho = { w: number; h: number };

function Pagina({ doc, numero, tamanho, escala, raiz, onVisivel }: {
  doc: PDFDocumentProxy;
  numero: number;
  tamanho: Tamanho;
  escala: number;
  raiz: HTMLElement | null;
  onVisivel: (n: number, ratio: number) => void;
}) {
  const caixa = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [perto, setPerto] = useState(false);
  const [pronta, setPronta] = useState(false);
  const w = Math.floor(tamanho.w * escala);
  const h = Math.floor(tamanho.h * escala);

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const obsPerto = new IntersectionObserver(([e]) => setPerto(e.isIntersecting), { root: raiz, rootMargin: "1200px 0px" });
    const obsVisivel = new IntersectionObserver(([e]) => onVisivel(numero, e.intersectionRatio), { root: raiz, threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
    obsPerto.observe(el);
    obsVisivel.observe(el);
    return () => { obsPerto.disconnect(); obsVisivel.disconnect(); };
  }, [numero, onVisivel, raiz]);

  useEffect(() => {
    if (!perto || !canvas.current) return;
    let tarefa: RenderTask | null = null;
    let cancelado = false;
    (async () => {
      const page = await doc.getPage(numero);
      if (cancelado || !canvas.current) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const viewport = page.getViewport({ scale: escala * dpr });
      const c = canvas.current;
      c.width = Math.floor(viewport.width);
      c.height = Math.floor(viewport.height);
      tarefa = page.render({ canvas: c, viewport });
      try {
        await tarefa.promise;
        if (!cancelado) setPronta(true);
      } catch { /* render cancelado (zoom ou saiu da tela) */ }
    })();
    return () => { cancelado = true; tarefa?.cancel(); };
  }, [doc, numero, escala, perto]);

  return (
    <div
      ref={caixa}
      data-pagina={numero}
      className="relative mx-auto overflow-hidden rounded-sm bg-[#FFFFFF] shadow-[0_8px_30px_rgba(0,0,0,.45)]"
      style={{ width: w, height: h }}
    >
      {perto && <canvas ref={canvas} aria-label={`Página ${numero}`} className="block h-full w-full" />}
      {!pronta && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#FFFFFF]">
          <Loader2 size={22} className="animate-spin text-[#9CA3AF]" aria-hidden />
        </div>
      )}
    </div>
  );
}

export function LeitorPDF({ titulo, src, voltarHref, voltarRotulo, chaveProgresso }: {
  titulo: string;
  src: string;
  voltarHref: string;
  voltarRotulo: string;
  chaveProgresso: string;
}) {
  const raiz = useRef<HTMLDivElement>(null);
  const rolagem = useRef<HTMLDivElement | null>(null);
  const [elRolagem, setElRolagem] = useState<HTMLDivElement | null>(null); // raiz dos observadores das páginas
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [tamanhos, setTamanhos] = useState<Tamanho[]>([]);
  const [carregado, setCarregado] = useState(0); // 0..1
  const [erro, setErro] = useState<string | null>(null);
  const [largura, setLargura] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [atual, setAtual] = useState(1);
  const [salva, setSalva] = useState<number | null>(null);
  const [telaCheia, setTelaCheia] = useState(false);
  const [paginaDigitada, setPaginaDigitada] = useState("");
  const visibilidade = useRef(new Map<number, number>());

  // Carrega o documento (o arquivo vem da rota protegida, com o login do aluno)
  useEffect(() => {
    let cancelado = false;
    let carregando: { destroy: () => Promise<void> } | null = null;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = WORKER;
        const tarefa = pdfjs.getDocument({ url: src, withCredentials: true, disableRange: true, disableStream: true });
        carregando = tarefa;
        tarefa.onProgress = ({ loaded, total }: { loaded: number; total: number }) => { if (total) setCarregado(loaded / total); };
        const d = await tarefa.promise;
        if (cancelado) return;
        const ts: Tamanho[] = [];
        for (let i = 1; i <= d.numPages; i++) {
          const vp = (await d.getPage(i)).getViewport({ scale: 1 });
          ts.push({ w: vp.width, h: vp.height });
        }
        if (cancelado) return;
        setTamanhos(ts);
        setDoc(d);
      } catch (e) {
        if (!cancelado) setErro(e instanceof Error && /403|401/.test(e.message) ? "Você não tem acesso a este arquivo." : "Não foi possível abrir o PDF. Tente novamente ou baixe o arquivo.");
      }
    })();
    return () => { cancelado = true; carregando?.destroy().catch(() => {}); };
  }, [src]);

  // Largura disponível (página cabe na tela com zoom 100%)
  useEffect(() => {
    const el = rolagem.current;
    if (!el) return;
    const medir = () => setLargura(el.clientWidth);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Página salva da última leitura
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const n = Number(localStorage.getItem(chaveProgresso));
        if (n > 1) setSalva(n);
      } catch { /* sem armazenamento */ }
    }, 0);
    return () => clearTimeout(t);
  }, [chaveProgresso]);

  useEffect(() => {
    const sair = () => setTelaCheia(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sair);
    return () => document.removeEventListener("fullscreenchange", sair);
  }, []);

  const total = tamanhos.length;
  const margem = largura < 640 ? 16 : 48;
  const base = tamanhos[0] ? Math.min(largura - margem, LARGURA_MAX) / tamanhos[0].w : 1;
  const escala = Math.max(0.2, base * zoom);

  const onVisivel = useCallback((n: number, ratio: number) => {
    visibilidade.current.set(n, ratio);
    let melhor = 1, maior = -1;
    visibilidade.current.forEach((r, p) => { if (r > maior || (r === maior && p < melhor)) { maior = r; melhor = p; } });
    if (maior > 0) setAtual(melhor);
  }, []);

  useEffect(() => {
    if (!doc || atual < 1) return;
    try { localStorage.setItem(chaveProgresso, String(atual)); } catch { /* idem */ }
  }, [atual, doc, chaveProgresso]);

  const irPara = useCallback((n: number) => {
    const alvo = rolagem.current?.querySelector(`[data-pagina="${Math.min(Math.max(1, n), total)}"]`);
    alvo?.scrollIntoView({ behavior: Math.abs(n - atual) > 2 ? "auto" : "smooth", block: "start" });
  }, [total, atual]);

  // Teclado: ←/→ e PageUp/PageDown mudam de página
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); irPara(atual + 1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); irPara(atual - 1); }
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [atual, irPara]);

  // Trava a rolagem da página de trás enquanto o leitor está aberto
  useEffect(() => {
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = antes; };
  }, []);

  function alternarTelaCheia() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else raiz.current?.requestFullscreen?.().catch(() => {});
  }

  const zoomIdx = ZOOMS.indexOf(zoom);
  const botao = "flex h-10 w-10 items-center justify-center rounded-lg text-[#D1D5DB] hover:bg-[#FFFFFF]/10 hover:text-[#FFFFFF] disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <div ref={raiz} className="fixed inset-0 z-[60] flex flex-col bg-[#111614] text-[#FFFFFF] [color-scheme:dark]">
      {/* Barra */}
      <header className="flex-shrink-0 border-b border-[#FFFFFF]/10 bg-[#0D1511]">
        <div className="flex h-14 items-center gap-2 px-2 sm:px-4">
          <Link href={voltarHref} className="flex h-10 items-center gap-1.5 rounded-lg px-2 text-sm text-[#D1D5DB] hover:bg-[#FFFFFF]/10 hover:text-[#FFFFFF]" aria-label={`Voltar para ${voltarRotulo}`}>
            <ArrowLeft size={18} /> <span className="hidden md:inline">{voltarRotulo}</span>
          </Link>
          <p className="min-w-0 flex-1 truncate text-sm font-semibold sm:text-base">{titulo}</p>

          {total > 0 && (
            <div className="hidden items-center gap-1 sm:flex">
              <button className={botao} onClick={() => irPara(atual - 1)} disabled={atual <= 1} aria-label="Página anterior"><ChevronLeft size={18} /></button>
              <form onSubmit={e => { e.preventDefault(); const n = Number(paginaDigitada); if (n) irPara(n); setPaginaDigitada(""); }} className="flex items-center gap-1 text-sm text-[#D1D5DB]">
                <input
                  value={paginaDigitada}
                  onChange={e => setPaginaDigitada(e.target.value.replace(/\D/g, "").slice(0, 3))}
                  placeholder={String(atual)}
                  inputMode="numeric"
                  aria-label="Ir para a página"
                  className="h-8 w-11 rounded-md border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 text-center text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF] focus:border-[#4ADE80] focus:outline-none"
                />
                <span>de {total}</span>
              </form>
              <button className={botao} onClick={() => irPara(atual + 1)} disabled={atual >= total} aria-label="Próxima página"><ChevronRight size={18} /></button>
              <span className="mx-1 h-6 w-px bg-[#FFFFFF]/15" aria-hidden />
              <button className={botao} onClick={() => setZoom(ZOOMS[Math.max(0, zoomIdx - 1)])} disabled={zoomIdx <= 0} aria-label="Diminuir zoom"><Minus size={18} /></button>
              <button onClick={() => setZoom(1)} className="h-8 min-w-[52px] rounded-md px-1 text-sm tabular-nums text-[#D1D5DB] hover:bg-[#FFFFFF]/10" title="Ajustar à largura">{Math.round(zoom * 100)}%</button>
              <button className={botao} onClick={() => setZoom(ZOOMS[Math.min(ZOOMS.length - 1, zoomIdx + 1)])} disabled={zoomIdx >= ZOOMS.length - 1} aria-label="Aumentar zoom"><Plus size={18} /></button>
              <button className={botao} onClick={alternarTelaCheia} aria-label={telaCheia ? "Sair da tela cheia" : "Tela cheia"}>{telaCheia ? <Minimize size={18} /> : <Expand size={18} />}</button>
            </div>
          )}
          <a href={`${src}?download=1`} className="flex h-10 items-center gap-1.5 rounded-lg bg-[#15803D] px-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#166534]" aria-label="Baixar PDF">
            <Download size={17} aria-hidden /> <span className="hidden sm:inline">Baixar</span>
          </a>
        </div>
        {/* Progresso de leitura */}
        <div className="h-0.5 bg-[#FFFFFF]/10" aria-hidden>
          <div className="h-full bg-[#4ADE80] transition-[width] duration-300" style={{ width: total ? `${(atual / total) * 100}%` : `${carregado * 100}%` }} />
        </div>
      </header>

      {/* Páginas */}
      <div ref={el => { rolagem.current = el; setElRolagem(el); }} className="relative flex-1 overflow-auto overscroll-contain">
        {erro ? (
          <div className="mx-auto mt-24 max-w-sm px-6 text-center">
            <p className="text-base text-[#FFFFFF]">{erro}</p>
            <a href={`${src}?download=1`} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF]"><Download size={16} /> Baixar o PDF</a>
          </div>
        ) : !doc || largura === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-[#D1D5DB]">
            <Loader2 size={28} className="animate-spin text-[#4ADE80]" aria-hidden />
            <p className="text-sm">Abrindo o manual… {carregado > 0 && `${Math.round(carregado * 100)}%`}</p>
          </div>
        ) : (
          <div className="flex min-w-fit flex-col items-center gap-4 px-2 py-4 sm:gap-6 sm:px-6 sm:py-8">
            {tamanhos.map((t, i) => (
              <Pagina key={i + 1} doc={doc} numero={i + 1} tamanho={t} escala={escala} raiz={elRolagem} onVisivel={onVisivel} />
            ))}
            <p className="pb-20 pt-2 text-sm text-[#9CA3AF] sm:pb-6">Fim do manual · {total} páginas</p>
          </div>
        )}

        {/* Continuar de onde parou */}
        {doc && salva && salva > 1 && atual === 1 && (
          <button
            onClick={() => { irPara(salva); setSalva(null); }}
            className="fixed left-1/2 top-20 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] shadow-lg"
          >
            <RotateCcw size={15} aria-hidden /> Continuar da página {salva}
          </button>
        )}
      </div>

      {/* Navegação no celular */}
      {total > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-10 flex justify-center sm:hidden">
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#FFFFFF]/10 bg-[#0D1511]/95 px-1.5 py-1 shadow-lg">
            <button className={botao} onClick={() => irPara(atual - 1)} disabled={atual <= 1} aria-label="Página anterior"><ChevronLeft size={18} /></button>
            <span className="min-w-[64px] text-center text-sm tabular-nums text-[#FFFFFF]">{atual} / {total}</span>
            <button className={botao} onClick={() => irPara(atual + 1)} disabled={atual >= total} aria-label="Próxima página"><ChevronRight size={18} /></button>
            <span className="mx-0.5 h-5 w-px bg-[#FFFFFF]/15" aria-hidden />
            <button className={botao} onClick={() => setZoom(z => (z === 1 ? 1.5 : 1))} aria-label={zoom === 1 ? "Ampliar" : "Ajustar à tela"}>{zoom === 1 ? <Plus size={18} /> : <Minus size={18} />}</button>
          </div>
        </div>
      )}
    </div>
  );
}
