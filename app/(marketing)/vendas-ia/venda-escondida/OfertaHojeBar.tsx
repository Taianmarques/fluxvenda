import { Clock } from "lucide-react";
import { ContagemHoje } from "../_ferramentas/ContagemHoje";

// Barra fixa no topo: preço de hoje ("de … por …") com contagem até 23h59 (horário de Brasília).
// Liga/desliga e o preço "de" ficam em config.ts (PRECO_DE_CENTAVOS).

export function OfertaHojeBar({ precoDe, preco, href }: { precoDe: string; preco: string; href: string }) {
  return (
    <a
      href={href}
      data-ve-cta="barra-topo"
      className="sticky top-0 z-50 block bg-[#15803D] text-white hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-3 py-2 text-center text-[13px] leading-snug sm:text-sm">
        <span className="font-semibold uppercase tracking-[0.08em]"><span className="mr-0.5 sm:hidden">Só hoje:</span><span className="hidden sm:inline">A oferta expira hoje</span></span>
        <span>
          de <s className="text-[#DCFCE7]">{precoDe}</s> por <strong className="font-extrabold">{preco}</strong>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1511] px-2.5 py-0.5 font-semibold">
          <Clock size={13} aria-hidden /> <ContagemHoje className="font-[family-name:var(--ve-texto)]" />
        </span>
      </div>
    </a>
  );
}
