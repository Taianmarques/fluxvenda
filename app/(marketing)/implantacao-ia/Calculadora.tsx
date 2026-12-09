"use client";

import { useId, useState } from "react";

// Calculadora de desperdício operacional: colaboradores × horas/dia × 22 dias úteis = horas mensais em
// tarefas repetitivas; × redução = horas recuperadas; × custo da hora = capacidade produtiva recuperada.

const DIAS_UTEIS = 22;
const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const horas = (v: number) => `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}h`;
const numero = (txt: string) => {
  const n = Number(txt.replace(/\D/g, ""));
  return Number.isFinite(n) ? Math.min(n, 9_999_999) : 0;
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

function CampoFaixa({ rotulo, valor, onChange, min, max, step, formato }: {
  rotulo: string; valor: number; onChange: (n: number) => void; min: number; max: number; step: number; formato: (n: number) => string;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-[#D6D3D1]">{rotulo}</label>
        <output htmlFor={id} className="text-xl font-extrabold text-[#FB923C]">{formato(valor)}</output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={valor} onChange={e => onChange(Number(e.target.value))} className="mt-3 w-full accent-[#F97316]" />
    </div>
  );
}

function Resultado({ rotulo, valor, destaque = false }: { rotulo: string; valor: string; destaque?: boolean }) {
  return (
    <div className={destaque
      ? "rounded-2xl border border-[#F97316]/40 bg-[linear-gradient(180deg,rgba(124,45,18,.35),rgba(28,16,10,.6))] p-5 shadow-[0_0_40px_-16px_rgba(249,115,22,.5)]"
      : "rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-5"}>
      <p className={`text-sm ${destaque ? "font-semibold text-[#FB923C]" : "text-[#A8A29E]"}`}>{rotulo}</p>
      <p className={`mt-1 break-words font-extrabold text-[#FAFAF9] ${destaque ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>{valor}</p>
    </div>
  );
}

export function Calculadora() {
  const [colaboradores, setColaboradores] = useState(20);
  const [horasDia, setHorasDia] = useState(2);
  const [custoHora, setCustoHora] = useState(25);
  const [reducao, setReducao] = useState(50);

  const horasMes = colaboradores * horasDia * DIAS_UTEIS;
  const recuperadas = horasMes * (reducao / 100);
  const valorMes = recuperadas * custoHora;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6 rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-5 sm:p-6">
        <CampoNumero rotulo="Quantidade de colaboradores" valor={colaboradores} onChange={setColaboradores} />
        <CampoFaixa rotulo="Horas diárias por pessoa em tarefas repetitivas" valor={horasDia} onChange={setHorasDia} min={0.5} max={8} step={0.5} formato={horas} />
        <CampoNumero rotulo="Custo médio da hora de trabalho (R$)" valor={custoHora} onChange={setCustoHora} prefixo="R$" />
        <CampoFaixa rotulo="Redução estimada dessas tarefas" valor={reducao} onChange={setReducao} min={10} max={90} step={5} formato={n => `${n}%`} />
      </div>
      <div className="flex flex-col gap-4" aria-live="polite">
        <div className="grid gap-4 sm:grid-cols-2">
          <Resultado rotulo="Horas mensais em tarefas repetitivas" valor={horas(horasMes)} />
          <Resultado rotulo="Horas potencialmente recuperadas" valor={horas(recuperadas)} />
        </div>
        <Resultado rotulo="Valor mensal da capacidade produtiva recuperada" valor={brl(valorMes)} destaque />
        <Resultado rotulo="Potencial anual" valor={brl(valorMes * 12)} />
        <p className="text-xs leading-relaxed text-[#78716C]">
          Simulação hipotética considerando 22 dias úteis por mês. O valor representa capacidade produtiva recuperada, não necessariamente economia financeira efetiva. Não desconta custos de implantação e manutenção.
        </p>
      </div>
    </div>
  );
}
