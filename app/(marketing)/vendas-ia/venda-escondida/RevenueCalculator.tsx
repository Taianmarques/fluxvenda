"use client";

import { useId, useRef, useState } from "react";
import { rastrear } from "./Rastreamento";

// Calculadora "Quanto dinheiro pode estar escondido no seu WhatsApp?"
// Faturamento potencial = oportunidades × ticket médio × percentual de recuperação.

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });

function apenasNumero(s: string, max: number) {
  const n = Number(s.replace(/\D/g, "").slice(0, 9));
  return Number.isFinite(n) ? Math.min(n, max) : 0;
}

export function RevenueCalculator() {
  const [oportunidades, setOportunidades] = useState(100);
  const [ticket, setTicket] = useState(800);
  const [percentual, setPercentual] = useState(5);
  const usou = useRef(false);
  const id = useId();

  const resultado = oportunidades * ticket * (percentual / 100);
  const recuperadas = oportunidades * (percentual / 100);

  function marcarUso() {
    if (usou.current) return;
    usou.current = true;
    rastrear("UsouCalculadora");
  }

  const campo = "mt-2 w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3.5 text-lg font-semibold text-[#111827] tabular-nums focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#15803D]/25";
  const rotulo = "block text-sm font-semibold text-[#111827]";

  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white">
      <div className="p-6 sm:p-8 space-y-6">
        <div>
          <label htmlFor={`${id}-op`} className={rotulo}>Oportunidades esquecidas</label>
          <p className="mt-0.5 text-sm text-[#4B5563]">Orçamentos, “vou pensar” e clientes que sumiram.</p>
          <input
            id={`${id}-op`}
            inputMode="numeric"
            value={oportunidades ? oportunidades.toLocaleString("pt-BR") : ""}
            onChange={e => { setOportunidades(apenasNumero(e.target.value, 100000)); marcarUso(); }}
            className={campo}
          />
        </div>
        <div>
          <label htmlFor={`${id}-tk`} className={rotulo}>Ticket médio de vendas</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 mt-1 -translate-y-1/2 text-lg font-semibold text-[#4B5563]">R$</span>
            <input
              id={`${id}-tk`}
              inputMode="numeric"
              value={ticket ? ticket.toLocaleString("pt-BR") : ""}
              onChange={e => { setTicket(apenasNumero(e.target.value, 10000000)); marcarUso(); }}
              className={`${campo} pl-12`}
            />
          </div>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={`${id}-pc`} className={rotulo}>Recuperação hipotética</label>
            <output htmlFor={`${id}-pc`} className="text-lg font-semibold text-[#15803D] tabular-nums">{percentual}%</output>
          </div>
          <input
            id={`${id}-pc`}
            type="range"
            min={1}
            max={30}
            step={1}
            value={percentual}
            onChange={e => { setPercentual(Number(e.target.value)); marcarUso(); }}
            className="mt-4 h-2 w-full cursor-pointer accent-[#15803D]"
          />
          <div className="mt-1 flex justify-between text-xs text-[#4B5563]"><span>1%</span><span>30%</span></div>
        </div>
      </div>

      <div className="flex flex-col justify-center bg-[#0D1511] p-6 sm:p-8" aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">Faturamento potencial</p>
        <p className="mt-3 font-[family-name:var(--ve-titulo)] text-[2.5rem] sm:text-5xl font-extrabold leading-none tracking-[-0.03em] text-white tabular-nums break-words">{brl(resultado)}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-[#D1D5DB]">
          Equivale a recuperar <strong className="font-semibold text-white">{recuperadas.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} {recuperadas === 1 ? "venda" : "vendas"}</strong> de {oportunidades.toLocaleString("pt-BR")} oportunidades.
        </p>
        <p className="mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-[#D1D5DB]">Simulação ilustrativa. Não representa previsão ou garantia de faturamento.</p>
      </div>
    </div>
  );
}
