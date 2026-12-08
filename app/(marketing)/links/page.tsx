import type { Metadata } from "next";
import { ArrowRight, GraduationCap, Lightbulb, MessageCircle, ScanSearch, Users, Workflow } from "lucide-react";

// Link da bio do Instagram (/links): perfil pessoal + produtos + serviços, cada um levando para a
// sua landing. Tudo editável nas constantes abaixo. Todo link sai com UTM de Instagram/bio, que as
// landings repassam ao checkout. Visual escuro quente com destaque cobre/laranja: produtos com
// borda e brilho laranja; serviços em cartões escuros discretos.

const PERFIL = {
  nome: "Taian Marques",
  bio: "Vendas, inteligência artificial e WhatsApp para empresas que querem vender mais.",
  foto: "/links/avatar.webp",
  instagram: "", // ex.: "taianmarques" (sem @) — vazio não mostra
};

const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=link-na-bio";

// href vazio = landing ainda não criada: o cartão aparece com "Em breve" e não é clicável.
// destaque = cartão com borda e brilho laranja (produtos).
type Item = { titulo: string; descricao: string; href: string; Icone: typeof MessageCircle; selo?: string; destaque?: boolean };

const PRODUTOS: Item[] = [
  { titulo: "Venda Escondida", descricao: "Recupere vendas esquecidas no WhatsApp, sem gastar mais com anúncios.", href: "/vendas-ia/dinheiro-parado", Icone: MessageCircle, selo: "Método R3", destaque: true },
  { titulo: "FluxVenda", descricao: "CRM com agente de IA no WhatsApp: atende, agenda e vende por você.", href: "/produtos/crm", Icone: Workflow, selo: "Plataforma", destaque: true },
];

const SERVICOS: Item[] = [
  { titulo: "Diagnóstico comercial", descricao: "Um raio-x das suas vendas: onde estão as perdas e o que ajustar primeiro.", href: "", Icone: ScanSearch },
  { titulo: "Estruturação de processos comerciais", descricao: "Funil, rotina e indicadores para a sua equipe vender com método.", href: "", Icone: Workflow },
  { titulo: "Treinamento Claude para empresários", descricao: "Use o Claude no dia a dia do negócio para analisar, escrever e decidir mais rápido.", href: "", Icone: GraduationCap },
  { titulo: "Treinamento de IA para equipes", descricao: "Sua equipe usando IA no atendimento, na prospecção e no pós-venda.", href: "", Icone: Users },
  { titulo: "Consultoria estratégica para implementar IA no seu negócio", descricao: "Plano e acompanhamento para colocar a IA para trabalhar na sua empresa.", href: "", Icone: Lightbulb },
];

export const metadata: Metadata = {
  title: `${PERFIL.nome} · Links`,
  description: PERFIL.bio,
  openGraph: { title: PERFIL.nome, description: PERFIL.bio, images: [{ url: PERFIL.foto, width: 320, height: 320, alt: PERFIL.nome }] },
};

export const viewport = { themeColor: "#0C0907", colorScheme: "dark" as const };

function comUtm(href: string) {
  return `${href}${href.includes("?") ? "&" : "?"}${UTM}`;
}

function Cartao({ item }: { item: Item }) {
  const { Icone } = item;
  const d = item.destaque;
  const conteudo = (
    <>
      <span className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border ${d ? "border-[#F97316]/40 bg-[#F97316]/[.12]" : "border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04]"} text-[#FB923C]`}>
        <Icone size={20} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        {item.selo && (
          <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-[#F97316]/[.08] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FB923C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FB923C]" aria-hidden />{item.selo}
          </span>
        )}
        <span className="block text-base font-bold leading-snug text-[#FAFAF9]">{item.titulo}</span>
        <span className="mt-1 block text-sm leading-snug text-[#A8A29E]">{item.descricao}</span>
      </span>
      {item.href ? (
        <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${d ? "border-[#F97316]/50 text-[#FB923C] group-hover:bg-[#F97316]/15" : "border-[#FFFFFF]/15 text-[#D6D3D1] group-hover:border-[#F97316]/50 group-hover:text-[#FB923C]"}`}>
          <ArrowRight size={16} aria-hidden />
        </span>
      ) : (
        <span className="flex-shrink-0 rounded-full border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-2.5 py-1 text-[11px] font-medium text-[#A8A29E]">Em breve</span>
      )}
    </>
  );
  const classe = `group flex items-center gap-4 rounded-2xl border p-4 ${d
    ? "border-[#F97316]/35 bg-[linear-gradient(180deg,rgba(124,45,18,.35),rgba(28,16,10,.6))] shadow-[0_0_40px_-12px_rgba(249,115,22,.45)]"
    : "border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025]"}`;
  return (
    <li>
      {item.href ? (
        <a
          href={comUtm(item.href)}
          className={`${classe} transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-[#F97316]/60 hover:shadow-[0_0_50px_-10px_rgba(249,115,22,.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB923C] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
        >
          {conteudo}
        </a>
      ) : (
        <div className={classe} aria-disabled="true">{conteudo}</div>
      )}
    </li>
  );
}

function Secao({ id, titulo, itens }: { id: string; titulo: string; itens: Item[] }) {
  if (itens.length === 0) return null;
  return (
    <section aria-labelledby={id} className="mt-8">
      <h2 id={id} className="px-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#78716C]">{titulo}</h2>
      <ul className="mt-3 space-y-3">{itens.map(i => <Cartao key={i.titulo} item={i} />)}</ul>
    </section>
  );
}

export default function LinksPage() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#0C0907] text-[#FAFAF9] [color-scheme:dark]">
      {/* Fundo: brilho laranja no alto + grade quente sutil */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(194,65,12,.28),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(251,146,60,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_65%)]" />

      <div className="relative mx-auto w-full max-w-md px-4 pb-12 pt-12 sm:pt-16">
        <header className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PERFIL.foto}
            alt={PERFIL.nome}
            width={112}
            height={112}
            fetchPriority="high"
            className="mx-auto h-28 w-28 rounded-full object-cover ring-2 ring-[#F97316]/60 ring-offset-4 ring-offset-[#0C0907] shadow-[0_0_45px_-6px_rgba(249,115,22,.55)]"
          />
          <h1 className="mt-5 text-2xl font-extrabold tracking-[-0.02em]">{PERFIL.nome}</h1>
          {PERFIL.instagram && (
            <a href={`https://instagram.com/${PERFIL.instagram}`} className="mt-1 inline-block text-sm text-[#A8A29E] hover:text-[#FB923C]">@{PERFIL.instagram}</a>
          )}
          <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-[#A8A29E]">{PERFIL.bio}</p>
        </header>

        <Secao id="sec-produtos" titulo="Produtos" itens={PRODUTOS} />
        <Secao id="sec-servicos" titulo="Serviços" itens={SERVICOS} />

        <footer className="mt-12 text-center text-xs text-[#57534E]">© {new Date().getFullYear()} {PERFIL.nome}</footer>
      </div>
    </main>
  );
}
