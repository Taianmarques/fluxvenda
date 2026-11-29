"use client";

import { useState } from "react";
import { ArrowLeft, Check, CheckCheck, Search } from "lucide-react";
import { useRoteiro } from "../_ferramentas/roteiro";

// Primeira dobra: lista de conversas do WhatsApp com vendas paradas, animada em loop.
//   1. As conversas esquecidas aparecem, cada uma com o valor parado, e o contador soma.
//   2. Uma conversa abre: a mensagem do Método R3 é enviada, o cliente responde.
//   3. A conversa volta para a lista como "recuperada" e o contador mostra o valor recuperado.
// Só anima visível; com "reduzir movimento", mostra o estado final. Altura fixa (sem CLS).

type Conversa = { nome: string; ultima: string; quando: string; motivo: string; valor: number };

const CONVERSAS: Conversa[] = [
  { nome: "Mariana", ultima: "Quanto fica o pacote completo?", quando: "12 dias", motivo: "Perguntou preço", valor: 1450 },
  { nome: "Carlos", ultima: "Vou ver com meu sócio e te falo", quando: "18 dias", motivo: "Orçamento sem resposta", valor: 2300 },
  { nome: "Patrícia", ultima: "Vou pensar e te retorno", quando: "3 semanas", motivo: "Disse que ia pensar", valor: 890 },
  { nome: "Rodrigo", ultima: "Semana que vem a gente fecha", quando: "1 mês", motivo: "Negociação parada", valor: 3200 },
  { nome: "Fernanda", ultima: "Amei, obrigada!", quando: "4 meses", motivo: "Cliente antigo", valor: 650 },
];
const RECUPERADA = 1; // Carlos
const TOTAL = CONVERSAS.reduce((s, c) => s + c.valor, 0);

const MSG_R3 = "Oi, Carlos! Sobre o projeto que conversamos, o investimento ficou acima do que você planejava ou tem algum outro ponto que precisamos ajustar para avançar?";
const RESPOSTA = "Oi! Ficou um pouco acima sim. Se for em 3x, pode me mandar o link que eu fecho.";

const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

type Estado = {
  linhas: number; // conversas visíveis
  etiquetas: number; // conversas com valor marcado
  total: number; // contador
  chat: 0 | 1 | 2 | 3 | 4; // 0 fechado · 1 aberto · 2 enviada · 3 digitando · 4 respondeu
  lida: boolean;
  recuperada: boolean;
};
const INICIO: Estado = { linhas: 0, etiquetas: 0, total: 0, chat: 0, lida: false, recuperada: false };
const FINAL: Estado = { linhas: 5, etiquetas: 5, total: TOTAL, chat: 0, lida: true, recuperada: true };

export function MotionConversas() {
  const [e, setE] = useState<Estado>(INICIO);
  const set = (p: Partial<Estado>) => setE(v => ({ ...v, ...p }));

  const ref = useRoteiro<HTMLDivElement>(async ({ espera, reduzido }) => {
    if (reduzido) { setE(FINAL); return; }
    setE(INICIO);
    if (!(await espera(500))) return;

    // 1. conversas e valores
    let soma = 0;
    for (let i = 0; i < CONVERSAS.length; i++) {
      set({ linhas: i + 1 });
      if (!(await espera(380))) return;
      set({ etiquetas: i + 1 });
      const de = soma;
      soma += CONVERSAS[i].valor;
      for (let k = 1; k <= 8; k++) {
        set({ total: Math.round(de + ((soma - de) * k) / 8) });
        if (!(await espera(35))) return;
      }
      if (!(await espera(220))) return;
    }
    if (!(await espera(1400))) return;

    // 2. abre a conversa do Carlos
    set({ chat: 1 });
    if (!(await espera(1100))) return;
    set({ chat: 2 });
    if (!(await espera(1300))) return;
    set({ lida: true });
    if (!(await espera(600))) return;
    set({ chat: 3 });
    if (!(await espera(1500))) return;
    set({ chat: 4 });
    if (!(await espera(2600))) return;

    // 3. volta para a lista: recuperada
    set({ chat: 0, recuperada: true });
    if (!(await espera(4200))) return;
  });

  const chatAberto = e.chat > 0;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Exemplo ilustrativo: lista de conversas do WhatsApp com vendas paradas somando ${reais(TOTAL)}. Uma conversa é retomada com uma mensagem do Método R3, o cliente responde e a venda é recuperada.`}
      className="relative mx-auto h-[540px] w-full max-w-[420px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111B21] text-left shadow-[0_40px_100px_-30px_rgba(0,0,0,.8)] sm:h-[545px]"
    >
      <div aria-hidden className="flex h-full flex-col">
        {/* Cabeçalho + contador */}
        <div className="flex items-center justify-between bg-[#202C33] px-4 py-3">
          <p className="text-[15px] font-semibold text-[#E9EDEF]">Conversas</p>
          <Search size={17} className="text-[#AEBAC1]" />
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-white/[.06] bg-[#0B141A] px-4 py-3">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#AEBAC1]">{e.recuperada ? "Recuperado" : "Dinheiro parado"}</p>
          <p className={`font-[family-name:var(--ve-titulo)] text-xl font-extrabold tabular-nums transition-colors duration-500 ${e.recuperada ? "text-[#4ADE80]" : "text-[#FCD34D]"}`}>
            {e.recuperada ? `+ ${reais(CONVERSAS[RECUPERADA].valor)}` : reais(e.total)}
          </p>
        </div>

        {/* Lista */}
        <ul className="relative flex-1">
          {CONVERSAS.map((c, i) => {
            const visivel = i < e.linhas;
            const etiqueta = i < e.etiquetas;
            const ok = e.recuperada && i === RECUPERADA;
            return (
              <li
                key={c.nome}
                className={`flex gap-3 border-b border-white/[.06] px-4 py-2 transition-[opacity,transform,background-color] duration-500 ${visivel ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"} ${ok ? "bg-[#4ADE80]/[.07]" : ""}`}
              >
                <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-[15px] font-semibold ${ok ? "bg-[#15803D] text-white" : "bg-[#2A3942] text-[#D1D7DB]"}`}>{c.nome[0]}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-[14.5px] font-medium text-[#E9EDEF]">{c.nome}</p>
                    <p className={`flex-shrink-0 text-[11px] ${ok ? "text-[#4ADE80]" : "text-[#AEBAC1]"}`}>{ok ? "agora" : c.quando}</p>
                  </div>
                  <p className="mt-0.5 truncate text-[13px] text-[#AEBAC1]">
                    {ok ? RESPOSTA : c.ultima}
                  </p>
                  <span
                    className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold transition-[opacity,transform] duration-300 ${etiqueta ? "scale-100 opacity-100" : "scale-90 opacity-0"} ${ok ? "bg-[#4ADE80]/15 text-[#4ADE80]" : "bg-[#FCD34D]/10 text-[#FCD34D]"}`}
                  >
                    {ok ? <><Check size={12} strokeWidth={3} /> Venda recuperada · {reais(c.valor)}</> : <>{c.motivo} · {reais(c.valor)}</>}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Conversa aberta */}
        <div className={`absolute inset-0 flex flex-col bg-[#0B141A] transition-transform duration-500 ease-out ${chatAberto ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center gap-3 bg-[#202C33] px-3 py-2.5">
            <ArrowLeft size={18} className="text-[#AEBAC1]" />
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2A3942] text-[14px] font-semibold text-[#D1D7DB]">C</span>
            <div className="leading-tight">
              <p className="text-[14.5px] font-medium text-[#E9EDEF]">Carlos</p>
              <p className="text-[11.5px] text-[#AEBAC1]">{e.chat === 3 ? "digitando…" : e.chat >= 2 ? "online" : "visto por último há 18 dias"}</p>
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-2 px-3 py-4 text-[13px] leading-snug">
            <p className="self-center rounded-md bg-[#182229] px-2.5 py-1 text-[11px] text-[#AEBAC1]">18 dias atrás</p>
            <Bolha voce>Segue o orçamento do projeto que combinamos: R$ 2.300.</Bolha>
            <Bolha>Vou ver com meu sócio e te falo</Bolha>
            <p className="self-center rounded-md bg-[#182229] px-2.5 py-1 text-[11px] text-[#AEBAC1]">Hoje</p>
            <div className={`transition-[opacity,transform] duration-300 ${e.chat >= 2 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
              <Bolha voce lida={e.lida} destaque>{MSG_R3}</Bolha>
            </div>
            <div className={`transition-[opacity,transform] duration-300 ${e.chat === 3 ? "translate-y-0 opacity-100" : "hidden"}`}>
              <span className="inline-flex gap-1 rounded-lg rounded-tl-none bg-[#202C33] px-3 py-2.5">
                {[0, 1, 2].map(k => <span key={k} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#AEBAC1]" style={{ animationDelay: `${k * 120}ms` }} />)}
              </span>
            </div>
            <div className={`transition-[opacity,transform] duration-300 ${e.chat >= 4 ? "translate-y-0 opacity-100" : "hidden"}`}>
              <Bolha>{RESPOSTA}</Bolha>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bolha({ children, voce = false, lida = false, destaque = false }: { children: React.ReactNode; voce?: boolean; lida?: boolean; destaque?: boolean }) {
  return (
    <div className={`flex ${voce ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[86%] rounded-lg px-2.5 py-1.5 text-[#E9EDEF] ${voce ? "rounded-tr-none bg-[#005C4B]" : "rounded-tl-none bg-[#202C33]"} ${destaque ? "ring-1 ring-[#4ADE80]/60" : ""}`}
      >
        {children}
        {voce && <CheckCheck size={14} className={`ml-1.5 inline -mb-0.5 ${lida ? "text-[#53BDEB]" : "text-[#AEBAC1]"}`} />}
      </p>
    </div>
  );
}
