"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, BadgeDollarSign, Check, Copy, Hourglass, ListOrdered, MessageCircle, PencilLine, RotateCcw, Scale, Search, Star,
  Users, Wallet, X,
} from "lucide-react";
import { ABORDAGENS, ESTILOS, OBJECOES, comNome, type Abordagem, type Estilo, type Objecao, type ObjecaoId } from "@/lib/venda-escondida/objecoes";
import { linkWhatsapp, normalizar, telefoneWhatsapp } from "@/lib/venda-escondida/mensagens";
import { copiarTexto, useFavoritos } from "@/lib/venda-escondida/ui";

// Arsenal R3 (área de membros do Venda Escondida): objeção → abordagem → estilo → resposta pronta.
// Mesmo visual da Biblioteca de Mensagens R3 (cores fixas em hex por causa do tema .vi da área
// logada). Favorito = abordagem + estilo, guardado neste navegador. Nada do cliente é salvo.

const ICONES: Record<Objecao["icone"], typeof Check> = {
  "badge-dollar-sign": BadgeDollarSign, scale: Scale, hourglass: Hourglass, wallet: Wallet, users: Users, "list-ordered": ListOrdered,
};
const OBJ = Object.fromEntries(OBJECOES.map(o => [o.id, o])) as Record<ObjecaoId, Objecao>;
const ROTULO_ESTILO = Object.fromEntries(ESTILOS.map(e => [e.id, e.rotulo])) as Record<Estilo, string>;
const chaveFav = (id: string, estilo: Estilo) => `${id}:${estilo}`;

function SeletorEstilo({ valor, onChange, nome }: { valor: Estilo; onChange: (e: Estilo) => void; nome: string }) {
  return (
    <div role="radiogroup" aria-label={`Estilo da resposta: ${nome}`} className="grid grid-cols-4 gap-1 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-1">
      {ESTILOS.map(e => (
        <button
          key={e.id}
          role="radio"
          aria-checked={valor === e.id}
          title={e.descricao}
          onClick={() => onChange(e.id)}
          className={`min-h-[38px] rounded-lg px-1 text-[13px] font-semibold transition-colors sm:text-sm ${valor === e.id ? "bg-[#15803D] text-[#FFFFFF]" : "text-[#4B5563] hover:text-[#111827]"}`}
        >
          {e.rotulo}
        </button>
      ))}
    </div>
  );
}

function Bolha({ texto }: { texto: string }) {
  return (
    <div className="rounded-xl bg-[#ECE5DD] p-3">
      <p className="ml-auto max-w-[92%] whitespace-pre-wrap break-words rounded-lg rounded-tr-none bg-[#DCF8C6] px-3 py-2 text-[15px] leading-snug text-[#111827] shadow-sm">
        {texto}
      </p>
    </div>
  );
}

export function ArsenalR3({ userId, produtoSlug, produtoNome, objecaoInicial, diaInicial }: {
  userId: string;
  produtoSlug: string;
  produtoNome: string;
  objecaoInicial: ObjecaoId | null;
  diaInicial: number | null;
}) {
  const [busca, setBusca] = useState("");
  const [aba, setAba] = useState<"todas" | "favoritas">("todas");
  const [objecao, setObjecao] = useState<ObjecaoId | null>(objecaoInicial);
  const [dia, setDia] = useState<number | null>(diaInicial);
  const [editando, setEditando] = useState<{ abordagem: Abordagem; estilo: Estilo } | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const { favs, alternar } = useFavoritos(`ve-arsenal-favoritos:${userId}`);
  const listaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const u = new URL(window.location.href);
    if (objecao) u.searchParams.set("objecao", objecao); else u.searchParams.delete("objecao");
    if (dia) u.searchParams.set("dia", String(dia)); else u.searchParams.delete("dia");
    window.history.replaceState(null, "", u.toString());
  }, [objecao, dia]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 2200);
    return () => clearTimeout(t);
  }, [aviso]);

  const termo = normalizar(busca.trim());
  // Cada item = abordagem + estilo inicial. Na busca, o estilo inicial é o primeiro cujo texto
  // combina; em Favoritas, um item por estilo favoritado.
  const itens = useMemo(() => {
    const out: { abordagem: Abordagem; estilo: Estilo }[] = [];
    for (const ab of ABORDAGENS) {
      if (objecao && ab.objecao !== objecao) continue;
      if (aba === "favoritas") {
        for (const e of ESTILOS) if (favs.has(chaveFav(ab.id, e.id))) out.push({ abordagem: ab, estilo: e.id });
        continue;
      }
      if (termo) {
        const palavras = termo.split(/\s+/);
        const base = normalizar(`${ab.titulo} ${OBJ[ab.objecao].titulo}`);
        const estiloQueCombina = ESTILOS.find(e => palavras.every(p => normalizar(`${base} ${ab.respostas[e.id]}`).includes(p)));
        if (!estiloQueCombina) continue;
        out.push({ abordagem: ab, estilo: palavras.every(p => base.includes(p)) ? "natural" : estiloQueCombina.id });
        continue;
      }
      out.push({ abordagem: ab, estilo: "natural" });
    }
    if (aba === "favoritas" && termo) {
      return out.filter(i => termo.split(/\s+/).every(p => normalizar(`${i.abordagem.titulo} ${OBJ[i.abordagem.objecao].titulo} ${i.abordagem.respostas[i.estilo]}`).includes(p)));
    }
    return out;
  }, [objecao, aba, favs, termo]);

  function escolherObjecao(id: ObjecaoId) {
    setObjecao(atual => (atual === id ? null : id));
    requestAnimationFrame(() => listaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  async function copiar(texto: string) {
    setAviso((await copiarTexto(texto)) ? "Resposta copiada" : "Não foi possível copiar");
  }

  const filtroAtivo = objecao || termo || aba === "favoritas";

  return (
    <div className="min-h-full bg-[#F8FAF9] text-[#111827] [color-scheme:light]">
      <header className="bg-[#0D1511] text-[#FFFFFF]">
        <div className="mx-auto max-w-5xl px-4 pb-8 pt-5 sm:px-6 sm:pb-10">
          <Link href={`/biblioteca/${produtoSlug}`} className="inline-flex items-center gap-1.5 text-sm text-[#D1D5DB] hover:text-[#FFFFFF]">
            <ArrowLeft size={15} /> {produtoNome}
          </Link>
          <h1 className="mt-4 text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl">
            Arsenal <span className="text-[#4ADE80]">R3</span>
          </h1>
          <p className="mt-2 text-base text-[#D1D5DB] sm:text-lg">Responda objeções comerciais de maneira natural, sem frases decoradas.</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#FFFFFF]">
            {[`${OBJECOES.length} objeções`, `${ABORDAGENS.length} abordagens`, `${ABORDAGENS.length * ESTILOS.length} respostas prontas`].map(t => (
              <li key={t} className="flex items-center gap-1.5"><Check size={14} strokeWidth={3} className="text-[#4ADE80]" aria-hidden />{t}</li>
            ))}
          </ul>
          <label className="relative mt-6 block">
            <span className="sr-only">Buscar resposta</span>
            <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]" aria-hidden />
            <input
              type="search"
              value={busca}
              onChange={e => setBusca(e.target.value)}
              placeholder="Buscar por palavra: caro, parcelas, resumo…"
              style={{ colorScheme: "light" }}
              className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] pl-11 pr-4 text-base text-[#111827] placeholder:text-[#6B7280] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#4ADE80]/40"
            />
          </label>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        {dia === 6 && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3">
            <p className="text-sm text-[#14532D]"><strong className="font-semibold">Operação R3 · Dia 06:</strong> contorne as objeções. Escolha o que o cliente disse e copie a resposta no estilo que combina com você.</p>
            <button onClick={() => setDia(null)} className="flex-shrink-0 text-sm font-medium text-[#15803D] hover:underline">Fechar</button>
          </div>
        )}

        <div role="tablist" aria-label="Filtro" className="inline-flex rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-1 text-sm">
          {([["todas", `Todas (${ABORDAGENS.length})`], ["favoritas", `Favoritas (${favs.size})`]] as const).map(([id, rotulo]) => (
            <button key={id} role="tab" aria-selected={aba === id} onClick={() => setAba(id)}
              className={`rounded-lg px-3.5 py-2 font-medium ${aba === id ? "bg-[#15803D] text-[#FFFFFF]" : "text-[#4B5563] hover:text-[#111827]"}`}>
              {id === "favoritas" && <Star size={14} className="-mt-0.5 mr-1 inline" aria-hidden />}{rotulo}
            </button>
          ))}
        </div>

        <h2 className="mt-7 text-sm font-semibold uppercase tracking-[0.12em] text-[#4B5563]">O que o cliente disse?</h2>
        <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-3">
          {OBJECOES.map(o => {
            const Icone = ICONES[o.icone];
            const ativa = objecao === o.id;
            return (
              <button key={o.id} onClick={() => escolherObjecao(o.id)} aria-pressed={ativa}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${ativa ? "border-[#15803D] bg-[#F0FDF4]" : "border-[#E5E7EB] bg-[#FFFFFF] hover:border-[#86EFAC]"}`}>
                <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${ativa ? "bg-[#15803D] text-[#FFFFFF]" : "bg-[#F0FDF4] text-[#15803D]"}`}><Icone size={18} aria-hidden /></span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold leading-snug text-[#111827]">“{o.titulo}”</span>
                  <span className="mt-0.5 block text-xs font-medium text-[#15803D]">5 abordagens</span>
                </span>
              </button>
            );
          })}
        </div>

        <div ref={listaRef} className="scroll-mt-4 pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold text-[#111827]">
              {objecao ? `“${OBJ[objecao].titulo}”` : aba === "favoritas" ? "Suas favoritas" : "Abordagens"}
              <span className="ml-2 text-sm font-medium text-[#4B5563]">{itens.length}</span>
            </h2>
            {filtroAtivo && (
              <button onClick={() => { setObjecao(null); setBusca(""); setAba("todas"); }} className="text-sm font-medium text-[#15803D] hover:underline">Limpar filtros</button>
            )}
          </div>

          {itens.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-[#D1D5DB] bg-[#FFFFFF] p-6 text-center text-[#4B5563]">
              {aba === "favoritas" ? "Você ainda não favoritou nenhuma resposta. Toque na estrela de uma abordagem para guardar o estilo escolhido." : "Nenhuma abordagem encontrada. Tente outra palavra."}
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {itens.map(i => (
                <CartaoAbordagem
                  key={`${i.abordagem.id}:${i.estilo}:${aba}:${termo}`}
                  abordagem={i.abordagem}
                  estiloInicial={i.estilo}
                  favs={favs}
                  onFavoritar={alternar}
                  onCopiar={copiar}
                  onEditar={estilo => setEditando({ abordagem: i.abordagem, estilo })}
                />
              ))}
            </ul>
          )}
        </div>
      </div>

      {editando && (
        <PainelEditar
          abordagem={editando.abordagem}
          estiloInicial={editando.estilo}
          favs={favs}
          onFavoritar={alternar}
          onCopiar={copiar}
          onFechar={() => setEditando(null)}
        />
      )}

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

function BotaoFavorito({ ativo, onClick }: { ativo: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-pressed={ativo} aria-label={ativo ? "Remover este estilo dos favoritos" : "Favoritar esta abordagem neste estilo"}
      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-[#F3F4F6]">
      <Star size={20} className={ativo ? "fill-[#F59E0B] text-[#F59E0B]" : ""} />
    </button>
  );
}

function CartaoAbordagem({ abordagem, estiloInicial, favs, onFavoritar, onCopiar, onEditar }: {
  abordagem: Abordagem;
  estiloInicial: Estilo;
  favs: Set<string>;
  onFavoritar: (chave: string) => void;
  onCopiar: (texto: string) => void;
  onEditar: (estilo: Estilo) => void;
}) {
  const [estilo, setEstilo] = useState<Estilo>(estiloInicial);
  const texto = abordagem.respostas[estilo];
  const fav = favs.has(chaveFav(abordagem.id, estilo));

  return (
    <li data-abordagem={abordagem.id} className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#15803D]">Abordagem {String(abordagem.numero).padStart(2, "0")} · “{OBJ[abordagem.objecao].titulo}”</p>
          <h3 className="mt-1 text-base font-bold leading-snug text-[#111827]">{abordagem.titulo}</h3>
        </div>
        <div className="-m-1.5"><BotaoFavorito ativo={fav} onClick={() => onFavoritar(chaveFav(abordagem.id, estilo))} /></div>
      </div>
      <div className="mt-3"><SeletorEstilo valor={estilo} onChange={setEstilo} nome={abordagem.titulo} /></div>
      <div className="mt-3" data-resposta><Bolha texto={texto} /></div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <button onClick={() => onCopiar(texto)} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6]">
          <Copy size={16} aria-hidden /> Copiar
        </button>
        <button onClick={() => onEditar(estilo)} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#15803D] text-sm font-semibold text-[#FFFFFF] hover:bg-[#166534]">
          <PencilLine size={16} aria-hidden /> Editar
        </button>
        <a href={linkWhatsapp(texto)} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#15803D] text-sm font-semibold text-[#15803D] hover:bg-[#F0FDF4]">
          <MessageCircle size={16} aria-hidden /> WhatsApp
        </a>
      </div>
    </li>
  );
}

function PainelEditar({ abordagem, estiloInicial, favs, onFavoritar, onCopiar, onFechar }: {
  abordagem: Abordagem;
  estiloInicial: Estilo;
  favs: Set<string>;
  onFavoritar: (chave: string) => void;
  onCopiar: (texto: string) => void;
  onFechar: () => void;
}) {
  const [estilo, setEstilo] = useState<Estilo>(estiloInicial);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [editado, setEditado] = useState<string | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);

  const original = comNome(abordagem.respostas[estilo], nome);
  const texto = editado ?? original;
  const fone = telefone.trim() ? telefoneWhatsapp(telefone) : null;
  const foneInvalido = telefone.trim() !== "" && !fone;
  const fav = favs.has(chaveFav(abordagem.id, estilo));

  useEffect(() => {
    area.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onFechar(); };
    document.addEventListener("keydown", esc);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = overflow; };
  }, [onFechar]);

  const campo = "mt-1 h-11 w-full rounded-lg border border-[#D1D5DB] bg-[#FFFFFF] px-3 text-base text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#4ADE80]/40";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D1511]/60 sm:items-center sm:p-4" onClick={onFechar}>
      <div role="dialog" aria-modal="true" aria-labelledby="arsenal-titulo" onClick={e => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-[#FFFFFF] text-[#111827] [color-scheme:light] sm:rounded-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-[#E5E7EB] px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#15803D]">“{OBJ[abordagem.objecao].titulo}”</p>
            <h2 id="arsenal-titulo" className="mt-0.5 text-lg font-bold leading-snug">{abordagem.titulo}</h2>
          </div>
          <div className="flex items-center gap-1">
            <BotaoFavorito ativo={fav} onClick={() => onFavoritar(chaveFav(abordagem.id, estilo))} />
            <button onClick={onFechar} aria-label="Fechar" className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#F3F4F6]"><X size={20} /></button>
          </div>
        </div>

        <div className="grid flex-1 gap-6 overflow-y-auto px-5 py-5 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold">Estilo</p>
              <div className="mt-1"><SeletorEstilo valor={estilo} onChange={e => { setEstilo(e); setEditado(null); }} nome={abordagem.titulo} /></div>
              <p className="mt-1 text-xs text-[#4B5563]">{ESTILOS.find(e => e.id === estilo)?.descricao}</p>
            </div>
            <label className="block">
              <span className="text-sm font-semibold">Nome do cliente <span className="font-normal text-[#4B5563]">(opcional)</span></span>
              <input value={nome} onChange={e => { setNome(e.target.value); setEditado(null); }} placeholder="Ex.: Ana" style={{ colorScheme: "light" }} className={campo} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Telefone do cliente <span className="font-normal text-[#4B5563]">(opcional)</span></span>
              <input value={telefone} onChange={e => setTelefone(e.target.value)} inputMode="tel" placeholder="(11) 99999-9999 ou +55 11 99999-9999"
                aria-invalid={foneInvalido} style={{ colorScheme: "light" }} className={`${campo} ${foneInvalido ? "border-[#B91C1C]" : ""}`} />
              <span className={`mt-1 block text-xs ${foneInvalido ? "text-[#B91C1C]" : "text-[#4B5563]"}`}>
                {foneInvalido ? "Confira o número: DDD + telefone, ou o código do país + número." : "Sem DDI, consideramos Brasil (+55). Sem telefone, você escolhe o contato no WhatsApp."}
              </span>
            </label>
            <div>
              <div className="flex items-center justify-between text-sm font-semibold">
                <label htmlFor="arsenal-resposta">Resposta</label>
                {editado !== null && (
                  <button type="button" onClick={() => setEditado(null)} className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D] hover:underline">
                    <RotateCcw size={12} aria-hidden /> Restaurar original
                  </button>
                )}
              </div>
              <textarea id="arsenal-resposta" ref={area} value={texto} onChange={e => setEditado(e.target.value)} rows={5} style={{ colorScheme: "light" }}
                className="mt-1 w-full rounded-lg border border-[#D1D5DB] bg-[#FFFFFF] p-3 text-[15px] leading-relaxed text-[#111827] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#4ADE80]/40" />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">Prévia · {ROTULO_ESTILO[estilo]}</p>
            <div className="mt-1 overflow-hidden rounded-xl border border-[#E5E7EB]">
              <div className="flex items-center gap-2.5 bg-[#075E54] px-3 py-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/25 text-sm font-semibold text-[#FFFFFF]">{(nome.trim()[0] ?? "C").toUpperCase()}</span>
                <p className="text-sm font-semibold text-[#FFFFFF]">{nome.trim() || "Cliente"}</p>
              </div>
              <div className="min-h-[160px] bg-[#ECE5DD]"><Bolha texto={texto} /></div>
            </div>
            <p className="mt-2 text-xs text-[#4B5563]">Nada é enviado automaticamente: o WhatsApp abre com o texto pronto para você revisar e enviar.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-[#E5E7EB] px-5 py-4">
          <button onClick={() => onCopiar(texto)} className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D1D5DB] text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6]">
            <Copy size={17} aria-hidden /> Copiar resposta
          </button>
          {foneInvalido ? (
            <span aria-disabled="true" className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E5E7EB] text-sm font-semibold text-[#4B5563]">
              <MessageCircle size={17} aria-hidden /> Confira o telefone
            </span>
          ) : (
            <a href={linkWhatsapp(texto, fone)} target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] text-sm font-semibold text-[#FFFFFF] hover:bg-[#166534]">
              <MessageCircle size={17} aria-hidden /> Abrir no WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
