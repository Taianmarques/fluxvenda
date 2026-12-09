import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

// Peças comuns das landings da marca pessoal do Taian (IA para Equipes e as próximas): escuro
// quente com destaque cobre/laranja, títulos em Manrope (--ve-titulo) e texto em Inter (--ve-texto).

export const WHATSAPP_TAIAN = "5584986374049";
export const linkWhatsapp = (mensagem: string) => `https://wa.me/${WHATSAPP_TAIAN}?text=${encodeURIComponent(mensagem)}`;

export const tituloFonte = "font-[family-name:var(--ve-titulo)] font-extrabold tracking-[-0.025em]";
export const cartao = "rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025]";
export const cartaoDestaque = "rounded-2xl border border-[#F97316]/35 bg-[linear-gradient(180deg,rgba(124,45,18,.3),rgba(28,16,10,.6))] shadow-[0_0_40px_-16px_rgba(249,115,22,.45)]";
export const iconeCaixa = "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-[#F97316]/40 bg-[#F97316]/[.12] text-[#FB923C]";

export function Etiqueta({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FB923C]">{children}</p>;
}

export function Selo({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/[.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#FB923C]" aria-hidden /> {children}
    </span>
  );
}

export function Titulo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`${tituloFonte} text-balance text-[1.75rem] leading-[1.12] text-[#FAFAF9] sm:text-4xl ${className}`}>{children}</h2>;
}

export function Laranja({ children }: { children: ReactNode }) {
  return <span className="text-[#FB923C]">{children}</span>;
}

export function Secao({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative border-t border-[#FFFFFF]/[.06] ${className}`}>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:py-24">{children}</div>
    </section>
  );
}

export const classeBotao = (grande = false) =>
  `group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#F97316] text-center font-bold text-[#1C0F07] shadow-[0_12px_40px_-12px_rgba(249,115,22,.7)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FB923C] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${grande ? "px-7 py-4 text-base sm:text-lg" : "px-6 py-3.5 text-[15px]"}`;

export function Botao({ texto, href, grande = false, className = "" }: { texto: string; href: string; grande?: boolean; className?: string }) {
  const externo = href.startsWith("http");
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${classeBotao(grande)} ${className}`}
    >
      {texto} <ArrowRight size={grande ? 20 : 18} aria-hidden className="flex-shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </a>
  );
}

// Fundo da primeira dobra: brilho laranja no alto + grade quente sutil
export function FundoTopo() {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(194,65,12,.3),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(251,146,60,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_65%)]" />
    </>
  );
}

// Foto do topo sobre fundo escuro: base no tom da página + mistura "lighten" + esfumado oval, para
// o fundo da foto sumir no fundo da página sem formar caixa.
export function FotoTopo({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <div className="relative mx-auto w-full max-w-[380px] lg:max-w-none lg:origin-top lg:scale-[1.12]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_closest-side_at_50%_45%,#0C0907_62%,transparent_100%)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        fetchPriority="high"
        className="relative h-auto w-full mix-blend-lighten [mask-image:radial-gradient(ellipse_closest-side_at_50%_45%,black_62%,transparent_100%)]"
      />
    </div>
  );
}

export function Rodape() {
  return (
    <footer className="border-t border-[#FFFFFF]/[.06] px-4 py-10 text-center text-xs text-[#57534E]">
      © {new Date().getFullYear()} Taian Marques · FluxVenda
    </footer>
  );
}
