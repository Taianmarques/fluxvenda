"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, BadgeDollarSign, CalendarClock, Check, Copy, FileText, Hourglass, MessageCircle, Repeat, Search, Star,
  Unplug, Wand2, X,
} from "lucide-react";
import {
  CATEGORIAS, DIA_CATEGORIAS, MENSAGENS, linkWhatsapp, normalizar, preencher, telefoneWhatsapp, variaveisDa,
  type Categoria, type CategoriaId, type Mensagem,
} from "@/lib/venda-escondida/mensagens";

// Biblioteca de Mensagens R3 (área de membros do Venda Escondida): escolher a situação, escolher a
// mensagem, personalizar, copiar ou abrir no WhatsApp. Cores fixas (hex) porque o tema escuro da
// área logada (.vi) redefine as cores do Tailwind. Favoritos ficam neste navegador (por usuário);
// nome e telefone do cliente não são salvos em lugar nenhum.

const ICONES: Record<Categoria["icone"], typeof Check> = {
  "badge-dollar-sign": BadgeDollarSign, "file-text": FileText, hourglass: Hourglass, "calendar-clock": CalendarClock, unplug: Unplug, repeat: Repeat,
};
const CAT = Object.fromEntries(CATEGORIAS.map(c => [c.id, c])) as Record<CategoriaId, Categoria>;
const titulo = "font-[family-name:var(--f-display,inherit)]";

function useFavoritos(userId: string) {
  const chave = `ve-mensagens-favoritas:${userId}`;
  const [favs, setFavs] = useState<Set<string>>(new Set());
  useEffect(() => {
    const t = setTimeout(() => { try {
      const salvo = JSON.parse(localStorage.getItem(chave) ?? "[]");
      if (Array.isArray(salvo)) setFavs(new Set(salvo.filter((x): x is string => typeof x === "string")));
    } catch { /* sem armazenamento: favoritos só nesta visita */ } }, 0);
    return () => clearTimeout(t);
  }, [chave]);
  const alternar = (id: string) => setFavs(atual => {
    const novo = new Set(atual);
    if (novo.has(id)) novo.delete(id); else novo.add(id);
    try { localStorage.setItem(chave, JSON.stringify([...novo])); } catch { /* idem */ }
    return novo;
  });
  return { favs, alternar };
}

async function copiarTexto(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const t = document.createElement("textarea");
    t.value = texto;
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  }
}

// Texto com as variáveis [assim] destacadas
function TextoComVariaveis({ texto }: { texto: string }) {
  const partes = texto.split(/(\[[^\]]+\])/g);
  return (
    <>
      {partes.map((p, i) => p.startsWith("[") && p.endsWith("]")
        ? <span key={i} className="rounded bg-[#DCFCE7] px-1 font-medium text-[#14532D]">{p}</span>
        : <span key={i}>{p}</span>)}
    </>
  );
}

export function BibliotecaMensagens({ userId, produtoSlug, produtoNome, categoriaInicial, diaInicial }: {
  userId: string;
  produtoSlug: string;
  produtoNome: string;
  categoriaInicial: CategoriaId | null;
  diaInicial: number | null;
}) {
  const [busca, setBusca] = useState("");
  const [aba, setAba] = useState<"todas" | "favoritas">("todas");
  const [categoria, setCategoria] = useState<CategoriaId | null>(categoriaInicial);
  const [dia, setDia] = useState<number | null>(diaInicial);
  const [personalizando, setPersonalizando] = useState<Mensagem | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const { favs, alternar } = useFavoritos(userId);
  const listaRef = useRef<HTMLDivElement>(null);

  // Categoria e dia na URL (link direto a partir da Operação R3)
  useEffect(() => {
    const u = new URL(window.location.href);
    if (categoria) u.searchParams.set("categoria", categoria); else u.searchParams.delete("categoria");
    if (dia) u.searchParams.set("dia", String(dia)); else u.searchParams.delete("dia");
    window.history.replaceState(null, "", u.toString());
  }, [categoria, dia]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 2200);
    return () => clearTimeout(t);
  }, [aviso]);

  const categoriasDoDia = useMemo(() => (dia ? DIA_CATEGORIAS[dia] ?? [] : null), [dia]);
  const termo = normalizar(busca.trim());
  const lista = useMemo(() => MENSAGENS.filter(msg => {
    if (aba === "favoritas" && !favs.has(msg.id)) return false;
    if (categoria && msg.categoria !== categoria) return false;
    if (!categoria && categoriasDoDia && !categoriasDoDia.includes(msg.categoria)) return false;
    if (termo) {
      const alvo = normalizar(`${msg.titulo} ${msg.conteudo} ${CAT[msg.categoria].titulo} ${msg.tags.join(" ")}`);
      if (!termo.split(/\s+/).every(p => alvo.includes(p))) return false;
    }
    return true;
  }), [aba, favs, categoria, categoriasDoDia, termo]);

  const contagem = (id: CategoriaId) => MENSAGENS.filter(m => m.categoria === id && (aba === "todas" || favs.has(m.id))).length;

  function escolherCategoria(id: CategoriaId | null) {
    setCategoria(atual => (atual === id ? null : id));
    setDia(null);
    requestAnimationFrame(() => listaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  async function copiar(texto: string) {
    setAviso((await copiarTexto(texto)) ? "Mensagem copiada" : "Não foi possível copiar");
  }

  const filtroAtivo = categoria || categoriasDoDia || termo || aba === "favoritas";

  return (
    <div className="min-h-full bg-[#F8FAF9] text-[#111827] [color-scheme:light]">
      {/* Cabeçalho */}
      <header className="bg-[#0D1511] text-[#FFFFFF]">
        <div className="mx-auto max-w-5xl px-4 pb-8 pt-5 sm:px-6 sm:pb-10">
          <Link href={`/biblioteca/${produtoSlug}`} className="inline-flex items-center gap-1.5 text-sm text-[#D1D5DB] hover:text-[#FFFFFF]">
            <ArrowLeft size={15} /> {produtoNome}
          </Link>
          <h1 className={`${titulo} mt-4 text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl`}>
            Biblioteca de Mensagens <span className="text-[#4ADE80]">R3</span>
          </h1>
          <p className="mt-2 text-base text-[#D1D5DB] sm:text-lg">Encontre a mensagem certa para recuperar suas oportunidades de vendas.</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#FFFFFF]">
            {[`${MENSAGENS.length} mensagens prontas`, `${CATEGORIAS.length} situações comerciais`, "Prontas para copiar e enviar"].map(t => (
              <li key={t} className="flex items-center gap-1.5"><Check size={14} strokeWidth={3} className="text-[#4ADE80]" aria-hidden />{t}</li>
            ))}
          </ul>
          <label className="relative mt-6 block">
            <span className="sr-only">Buscar mensagem</span>
            <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]" aria-hidden />
            <input
              type="search"
              value={busca}
              onChange={e => setBusca(e.target.value)}
              placeholder="Buscar por palavra: preço, orçamento, pensar…"
              style={{ colorScheme: "light" }}
              className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] pl-11 pr-4 text-base text-[#111827] placeholder:text-[#6B7280] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#4ADE80]/40"
            />
          </label>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Missão do dia (vindo da Operação R3) */}
        {dia && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3">
            <p className="text-sm text-[#14532D]">
              <strong className="font-semibold">Operação R3 · Dia {String(dia).padStart(2, "0")}:</strong>{" "}
              {dia === 6
                ? "hoje o foco é o Arsenal de Objeções, no módulo de objeções do produto."
                : `mensagens para ${(categoriasDoDia ?? []).map(c => CAT[c].titulo.toLowerCase()).join(", ")}.`}
            </p>
            <button onClick={() => setDia(null)} className="flex-shrink-0 text-sm font-medium text-[#15803D] underline-offset-2 hover:underline">Ver todas</button>
          </div>
        )}

        {/* Todas × Favoritas */}
        <div role="tablist" aria-label="Filtro" className="inline-flex rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-1 text-sm">
          {([["todas", `Todas (${MENSAGENS.length})`], ["favoritas", `Favoritas (${favs.size})`]] as const).map(([id, rotulo]) => (
            <button
              key={id}
              role="tab"
              aria-selected={aba === id}
              onClick={() => setAba(id)}
              className={`rounded-lg px-3.5 py-2 font-medium ${aba === id ? "bg-[#15803D] text-[#FFFFFF]" : "text-[#4B5563] hover:text-[#111827]"}`}
            >
              {id === "favoritas" && <Star size={14} className="-mt-0.5 mr-1 inline" aria-hidden />}{rotulo}
            </button>
          ))}
        </div>

        {/* Situações */}
        <h2 className="mt-7 text-sm font-semibold uppercase tracking-[0.12em] text-[#4B5563]">Qual é a situação do cliente?</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIAS.map(c => {
            const Icone = ICONES[c.icone];
            const ativa = categoria === c.id || (!categoria && !!categoriasDoDia?.includes(c.id));
            return (
              <button
                key={c.id}
                onClick={() => escolherCategoria(c.id)}
                aria-pressed={categoria === c.id}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${ativa ? "border-[#15803D] bg-[#F0FDF4]" : "border-[#E5E7EB] bg-[#FFFFFF] hover:border-[#86EFAC]"}`}
              >
                <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${ativa ? "bg-[#15803D] text-[#FFFFFF]" : "bg-[#F0FDF4] text-[#15803D]"}`}><Icone size={18} aria-hidden /></span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold leading-snug text-[#111827]">{c.titulo}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-[#4B5563]">{c.descricao}</span>
                  <span className="mt-1 block text-xs font-medium text-[#15803D]">{contagem(c.id)} {contagem(c.id) === 1 ? "mensagem" : "mensagens"}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Mensagens */}
        <div ref={listaRef} className="scroll-mt-4 pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold text-[#111827]">
              {categoria ? CAT[categoria].titulo : aba === "favoritas" ? "Suas favoritas" : "Mensagens"}
              <span className="ml-2 text-sm font-medium text-[#4B5563]">{lista.length}</span>
            </h2>
            {filtroAtivo && (
              <button onClick={() => { setCategoria(null); setDia(null); setBusca(""); setAba("todas"); }} className="text-sm font-medium text-[#15803D] hover:underline">
                Limpar filtros
              </button>
            )}
          </div>

          {lista.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-[#D1D5DB] bg-[#FFFFFF] p-6 text-center text-[#4B5563]">
              {aba === "favoritas" ? "Você ainda não favoritou nenhuma mensagem. Toque na estrela de uma mensagem para guardá-la aqui." : "Nenhuma mensagem encontrada. Tente outra palavra."}
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {lista.map(msg => {
                const fav = favs.has(msg.id);
                return (
                  <li key={msg.id} data-mensagem={msg.id} className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-base font-bold leading-snug text-[#111827]">{msg.titulo}</h3>
                        <p className="mt-0.5 text-xs font-medium text-[#15803D]">{CAT[msg.categoria].titulo}</p>
                      </div>
                      <button
                        onClick={() => alternar(msg.id)}
                        aria-pressed={fav}
                        aria-label={fav ? "Remover dos favoritos" : "Favoritar"}
                        className="-m-1.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-[#F3F4F6]"
                      >
                        <Star size={20} className={fav ? "fill-[#F59E0B] text-[#F59E0B]" : ""} />
                      </button>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#111827]"><TextoComVariaveis texto={msg.conteudo} /></p>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <button onClick={() => copiar(msg.conteudo)} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6]">
                        <Copy size={16} aria-hidden /> Copiar
                      </button>
                      <button onClick={() => setPersonalizando(msg)} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#15803D] text-sm font-semibold text-[#FFFFFF] hover:bg-[#166534]">
                        <Wand2 size={16} aria-hidden /> Personalizar
                      </button>
                      <a
                        href={linkWhatsapp(msg.conteudo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#15803D] text-sm font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
                      >
                        <MessageCircle size={16} aria-hidden /> WhatsApp
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {personalizando && (
        <PainelPersonalizar
          mensagem={personalizando}
          favorita={favs.has(personalizando.id)}
          onFavoritar={() => alternar(personalizando.id)}
          onCopiar={copiar}
          onFechar={() => setPersonalizando(null)}
        />
      )}

      {/* Confirmação discreta */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {aviso && (
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0D1511] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] shadow-lg">
            <Check size={16} className="text-[#4ADE80]" aria-hidden /> {aviso}
          </span>
        )}
      </div>
    </div>
  );
}

function PainelPersonalizar({ mensagem, favorita, onFavoritar, onCopiar, onFechar }: {
  mensagem: Mensagem;
  favorita: boolean;
  onFavoritar: () => void;
  onCopiar: (texto: string) => void;
  onFechar: () => void;
}) {
  const campos = variaveisDa(mensagem.conteudo);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [telefone, setTelefone] = useState("");
  const [editado, setEditado] = useState<string | null>(null); // texto editado à mão (null = segue os campos)
  const primeiroCampo = useRef<HTMLInputElement>(null);

  const automatico = preencher(mensagem.conteudo, valores);
  const texto = editado ?? automatico;
  const fone = telefone.trim() ? telefoneWhatsapp(telefone) : null;
  const foneInvalido = telefone.trim() !== "" && !fone;
  const pendentes = /\[(nome|produto complementar|produto)\]/.test(texto);

  useEffect(() => {
    primeiroCampo.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onFechar(); };
    document.addEventListener("keydown", esc);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = overflow; };
  }, [onFechar]);

  const campo = "mt-1 h-11 w-full rounded-lg border border-[#D1D5DB] bg-[#FFFFFF] px-3 text-base text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#4ADE80]/40";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D1511]/60 sm:items-center sm:p-4" onClick={onFechar}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pers-titulo"
        onClick={e => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-[#FFFFFF] text-[#111827] [color-scheme:light] sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#E5E7EB] px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#15803D]">Personalizar</p>
            <h2 id="pers-titulo" className="mt-0.5 text-lg font-bold leading-snug">{mensagem.titulo}</h2>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={onFavoritar} aria-pressed={favorita} aria-label={favorita ? "Remover dos favoritos" : "Favoritar"} className="flex h-10 w-10 items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-[#F3F4F6]">
              <Star size={20} className={favorita ? "fill-[#F59E0B] text-[#F59E0B]" : ""} />
            </button>
            <button onClick={onFechar} aria-label="Fechar" className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#F3F4F6]"><X size={20} /></button>
          </div>
        </div>

        <div className="grid flex-1 gap-6 overflow-y-auto px-5 py-5 md:grid-cols-2">
          <div className="space-y-4">
            {campos.map((v, i) => (
              <label key={v.chave} className="block">
                <span className="text-sm font-semibold">{v.rotulo}</span>
                <input
                  ref={i === 0 ? primeiroCampo : undefined}
                  value={valores[v.chave] ?? ""}
                  onChange={e => { setValores(s => ({ ...s, [v.chave]: e.target.value })); setEditado(null); }}
                  placeholder={`Ex.: ${v.exemplo}`}
                  style={{ colorScheme: "light" }}
                  className={campo}
                />
              </label>
            ))}
            <label className="block">
              <span className="text-sm font-semibold">Telefone do cliente <span className="font-normal text-[#4B5563]">(opcional)</span></span>
              <input
                ref={campos.length === 0 ? primeiroCampo : undefined}
                value={telefone}
                onChange={e => setTelefone(e.target.value)}
                inputMode="tel"
                placeholder="(11) 99999-9999 ou +55 11 99999-9999"
                aria-invalid={foneInvalido}
                style={{ colorScheme: "light" }}
                className={`${campo} ${foneInvalido ? "border-[#B91C1C]" : ""}`}
              />
              <span className={`mt-1 block text-xs ${foneInvalido ? "text-[#B91C1C]" : "text-[#4B5563]"}`}>
                {foneInvalido ? "Confira o número: DDD + telefone, ou o código do país + número." : "Sem DDI, consideramos Brasil (+55). Sem telefone, você escolhe o contato no WhatsApp."}
              </span>
            </label>
            <label className="block">
              <span className="flex items-center justify-between text-sm font-semibold">
                Mensagem
                {editado !== null && <button type="button" onClick={() => setEditado(null)} className="text-xs font-medium text-[#15803D] hover:underline">Voltar ao texto original</button>}
              </span>
              <textarea
                value={texto}
                onChange={e => setEditado(e.target.value)}
                rows={6}
                style={{ colorScheme: "light" }}
                className="mt-1 w-full rounded-lg border border-[#D1D5DB] bg-[#FFFFFF] p-3 text-[15px] leading-relaxed text-[#111827] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#4ADE80]/40"
              />
              {pendentes && <span className="mt-1 block text-xs text-[#92400E]">Ainda há campos entre colchetes para preencher.</span>}
            </label>
          </div>

          {/* Prévia no estilo WhatsApp */}
          <div>
            <p className="text-sm font-semibold">Prévia</p>
            <div className="mt-1 overflow-hidden rounded-xl border border-[#E5E7EB]">
              <div className="flex items-center gap-2.5 bg-[#075E54] px-3 py-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/25 text-sm font-semibold text-[#FFFFFF]">{(valores.nome?.trim()[0] ?? "C").toUpperCase()}</span>
                <p className="text-sm font-semibold text-[#FFFFFF]">{valores.nome?.trim() || "Cliente"}</p>
              </div>
              <div className="min-h-[180px] bg-[#ECE5DD] p-3">
                <div className="ml-auto max-w-[88%] whitespace-pre-wrap break-words rounded-lg rounded-tr-none bg-[#DCF8C6] px-3 py-2 text-[14px] leading-snug text-[#111827] shadow-sm">
                  {texto}
                  <span className="ml-2 inline-block align-bottom text-[10px] text-[#4B5563]">agora</span>
                </div>
              </div>
            </div>
            <p className="mt-2 text-xs text-[#4B5563]">Nada é enviado automaticamente: o WhatsApp abre com o texto pronto para você revisar e enviar.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-[#E5E7EB] px-5 py-4">
          <button onClick={() => onCopiar(texto)} className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D1D5DB] text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6]">
            <Copy size={17} aria-hidden /> Copiar mensagem
          </button>
          {foneInvalido ? (
            <span className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E5E7EB] text-sm font-semibold text-[#4B5563]" aria-disabled="true">
              <MessageCircle size={17} aria-hidden /> Confira o telefone
            </span>
          ) : (
            <a
              href={linkWhatsapp(texto, fone)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] text-sm font-semibold text-[#FFFFFF] hover:bg-[#166534]"
            >
              <MessageCircle size={17} aria-hidden /> Abrir no WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
