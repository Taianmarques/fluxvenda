import { ArrowDown } from "lucide-react";

// Primeira dobra da /dinheiro-parado: fluxograma "clientes atraídos → compraram / não compraram →
// conversas esquecidas → oportunidade do Método R3", no fundo escuro. Os blocos surgem em sequência
// ao carregar (só CSS; com "reduzir movimento", aparecem direto).

const linha = "absolute bg-[#4B5563]";

export function FluxoOportunidade() {
  return (
    <div className="fx w-full rounded-3xl border border-white/10 bg-white/[.03] p-5 text-center sm:p-7">
      <style>{`
        @keyframes fx-in { from { opacity: 0; transform: translateY(8px) } }
        @keyframes fx-pulso { 0%, 100% { box-shadow: 0 0 0 0 rgba(74,222,128,.45) } 50% { box-shadow: 0 0 0 10px rgba(74,222,128,0) } }
        .fx [data-p] { animation: fx-in .5s ease-out both }
        .fx [data-p="1"] { animation-delay: .15s } .fx [data-p="2"] { animation-delay: .45s } .fx [data-p="3"] { animation-delay: .75s }
        .fx [data-p="4"] { animation-delay: 1.05s } .fx [data-p="5"] { animation-delay: 1.35s }
        .fx .fx-alvo { animation: fx-in .5s ease-out 1.35s both, fx-pulso 2.4s ease-in-out 2s infinite }
        @media (prefers-reduced-motion: reduce) { .fx [data-p], .fx .fx-alvo { animation: none } }
      `}</style>

      <p data-p="0" className="font-[family-name:var(--ve-titulo)] text-lg font-extrabold leading-snug text-white sm:text-xl">O problema pode não ser a falta de clientes.</p>
      <p data-p="0" className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#D1D5DB]">
        Todos os dias você investe tempo e dinheiro para atrair oportunidades. Mas o que acontece com quem não compra no primeiro contato?
      </p>

      <div data-p="1" className="mt-6 rounded-2xl border border-[#4ADE80]/40 bg-[#4ADE80]/10 px-4 py-4">
        <p className="font-[family-name:var(--ve-titulo)] text-lg font-extrabold uppercase tracking-[0.02em] text-[#4ADE80] sm:text-xl">Clientes atraídos</p>
      </div>

      {/* Bifurcação */}
      <div data-p="2" aria-hidden className="relative h-9">
        <span className={`${linha} left-1/2 top-0 h-1/2 w-0.5 -translate-x-1/2`} />
        <span className={`${linha} left-1/4 right-1/4 top-1/2 h-0.5`} />
        <span className={`${linha} left-1/4 top-1/2 h-1/2 w-0.5 -translate-x-1/2`} />
        <span className={`${linha} left-3/4 top-1/2 h-1/2 w-0.5 -translate-x-1/2`} />
      </div>

      <div data-p="2" className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#4ADE80]/[.12] px-3 py-4">
          <p className="text-base font-semibold text-[#86EFAC] sm:text-lg">Compraram</p>
        </div>
        <div className="rounded-xl bg-[#F87171]/[.14] px-3 py-4">
          <p className="text-base font-semibold text-[#FCA5A5] sm:text-lg">Não compraram</p>
        </div>
      </div>

      <div data-p="3" aria-hidden className="relative h-6">
        <span className={`${linha} left-3/4 top-0 h-full w-0.5 -translate-x-1/2`} />
      </div>
      <div data-p="3" className="grid grid-cols-2 gap-3">
        <div className="col-start-2 rounded-xl bg-white/[.07] px-3 py-3.5">
          <p className="text-base font-medium text-[#E5E7EB] sm:text-lg">Conversas esquecidas</p>
        </div>
      </div>

      <div data-p="4" aria-hidden className="relative h-7">
        <span className="absolute left-3/4 top-0 h-full w-0.5 -translate-x-1/2 bg-[#4ADE80]" />
      </div>

      <div className="fx-alvo relative rounded-2xl bg-[#4ADE80] px-4 py-4">
        <span aria-hidden className="absolute left-3/4 top-0 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0D1511]">
          <ArrowDown size={15} strokeWidth={2.5} />
        </span>
        <p className="font-[family-name:var(--ve-titulo)] text-base font-extrabold uppercase leading-snug tracking-[0.01em] text-[#0D1511] sm:text-xl">Aqui está a oportunidade do Método R3</p>
      </div>
    </div>
  );
}
