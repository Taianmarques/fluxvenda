"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

// Barra fixa no celular: aparece depois que o visitante sai da primeira dobra (#topo) e some
// enquanto a oferta principal (#oferta) ou o CTA final (#cta-final) estão na tela. A página
// reserva espaço no fim (pb-24) para a barra não cobrir conteúdo.

export function MobileStickyCTA({ href, preco, precoDe }: { href: string; preco: string; precoDe: string }) {
  const [passouTopo, setPassouTopo] = useState(false);
  const [ofertaVisivel, setOfertaVisivel] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const topo = document.getElementById("topo");
    const alvos = ["oferta", "cta-final"].map(id => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const visiveis = new Set<Element>();

    const obsTopo = new IntersectionObserver(([en]) => setPassouTopo(!en.isIntersecting && en.boundingClientRect.top < 0));
    const obsOferta = new IntersectionObserver(entradas => {
      entradas.forEach(en => (en.isIntersecting ? visiveis.add(en.target) : visiveis.delete(en.target)));
      setOfertaVisivel(visiveis.size > 0);
    }, { threshold: 0.15 });
    if (topo) obsTopo.observe(topo);
    alvos.forEach(a => obsOferta.observe(a));
    return () => { obsTopo.disconnect(); obsOferta.disconnect(); };
  }, []);

  const visivel = passouTopo && !ofertaVisivel;

  return (
    <div
      aria-hidden={!visivel}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0D1511] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 motion-reduce:transition-none ${visivel ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 leading-tight">
          <p className="font-[family-name:var(--ve-titulo)] text-lg font-extrabold tracking-tight text-white">{preco}</p>
          <p className="text-[11px] text-[#D1D5DB]">{precoDe ? <>de <s>{precoDe}</s></> : "Pagamento único"}</p>
        </div>
        <a
          href={href}
          data-ve-cta="barra-fixa"
          tabIndex={visivel ? 0 : -1}
          className="flex min-h-[48px] min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#15803D] px-3 text-center text-[13px] font-bold text-white hover:bg-[#166534] min-[380px]:text-sm"
        >
          RECUPERAR MINHAS VENDAS <ArrowRight size={16} className="hidden flex-shrink-0 min-[360px]:block" />
        </a>
      </div>
    </div>
  );
}
