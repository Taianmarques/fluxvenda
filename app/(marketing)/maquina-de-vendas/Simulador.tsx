"use client";

import { useId, useState } from "react";

// Simulador de potencial comercial: faturamento = oportunidades × ticket × conversão.
// Simulação hipotética — o aviso abaixo dos números deixa isso claro.

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const numero = (txt: string) => {
  const n = Number(txt.replace(/\D/g, ""));
  return Number.isFinite(n) ? Math.min(n, 999_999_999) : 0;
};

function CampoNumero({ rotulo, valor, onChange, prefixo }: { rotulo: string; valor: number; onChange: (n: number) => void; prefixo?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-[#D6D3D1]">{rotulo}</label>
      <div className="mt-2 flex items-center rounded-xl border border-[#FFFFFF]/12 bg-[#0C0907] px-4 focus-within:border-[#F97316]/70">
        {prefixo && <span className="mr-2 text-[#78716C]">{prefixo}</span>}
        <input
          id={id}
          inputMode="numeric"
          value={valor ? valor.toLocaleString("pt-BR") : ""}
          onChange={e => onChange(numero(e.target.value))}
          className="h-12 w-full min-w-0 bg-transparent text-lg font-semibold text-[#FAFAF9] outline-none"
        />
      </div>
    </div>
  );
}

function CampoTaxa({ rotulo, valor, onChange }: { rotulo: string; valor: number; onChange: (n: number) => void }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-[#D6D3D1]">{rotulo}</label>
        <output htmlFor={id} className="text-xl font-extrabold text-[#FB923C]">{valor}%</output>
      </div>
      <input
        id={id}
        type="range"
        min={1}
        max={60}
        step={1}
        value={valor}
        onChange={e => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[#F97316]"
      />
    </div>
  );
}

export function Simulador() {
  const [oportunidades, setOportunidades] = useState(500);
  const [ticket, setTicket] = useState(10000); // ICP: faturamento acima de R$ 500 mil/mês
  const [atual, setAtual] = useState(10);
  const [desejada, setDesejada] = useState(15);

  const fatAtual = oportunidades * ticket * (atual / 100);
  const fatProjetado = oportunidades * ticket * (desejada / 100);
  const diferenca = fatProjetado - fatAtual;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6 rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-5 sm:p-6">
        <CampoNumero rotulo="Oportunidades comerciais por mês" valor={oportunidades} onChange={setOportunidades} />
        <CampoNumero rotulo="Ticket médio de vendas (R$)" valor={ticket} onChange={setTicket} prefixo="R$" />
        <CampoTaxa rotulo="Taxa de conversão atual" valor={atual} onChange={setAtual} />
        <CampoTaxa rotulo="Taxa de conversão desejada" valor={desejada} onChange={setDesejada} />
      </div>
      <div className="flex flex-col gap-4" aria-live="polite">
        <div className="rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-5">
          <p className="text-sm text-[#A8A29E]">Faturamento mensal atual estimado</p>
          <p className="mt-1 break-words text-2xl font-extrabold text-[#FAFAF9] sm:text-3xl">{brl(fatAtual)}</p>
        </div>
        <div className="rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-5">
          <p className="text-sm text-[#A8A29E]">Faturamento mensal com a conversão desejada</p>
          <p className="mt-1 break-words text-2xl font-extrabold text-[#FAFAF9] sm:text-3xl">{brl(fatProjetado)}</p>
        </div>
        <div className="rounded-2xl border border-[#F97316]/40 bg-[linear-gradient(180deg,rgba(124,45,18,.35),rgba(28,16,10,.6))] p-5 shadow-[0_0_40px_-16px_rgba(249,115,22,.5)]">
          <p className="text-sm font-semibold text-[#FB923C]">Diferença de faturamento mensal</p>
          <p className="mt-1 break-words text-3xl font-extrabold text-[#FAFAF9] sm:text-4xl">{brl(diferenca)}</p>
        </div>
        <div className="rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-5">
          <p className="text-sm text-[#A8A29E]">Diferença acumulada em 12 meses</p>
          <p className="mt-1 break-words text-2xl font-extrabold text-[#FAFAF9] sm:text-3xl">{brl(diferenca * 12)}</p>
        </div>
        <p className="text-xs leading-relaxed text-[#78716C]">Simulação hipotética de faturamento bruto, mantendo o volume de oportunidades e ticket médio. Não considera custos adicionais nem representa garantia de resultado.</p>
      </div>
    </div>
  );
}
