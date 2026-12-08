import type { Metadata } from "next";
import { ArrowRight, GraduationCap, Lightbulb, MessageCircle, ScanSearch, Users, Workflow } from "lucide-react";

// Link da bio do Instagram (/links): perfil pessoal + produtos + serviços, cada um levando para a
// sua landing. Tudo editável nas constantes abaixo. Todo link sai com UTM de Instagram/bio, que as
// landings repassam ao checkout. Visual neutro (preto, cinza e branco), um só estilo de cartão.

const PERFIL = {
  nome: "Taian Marques",
  bio: "Vendas, inteligência artificial e WhatsApp para empresas que querem vender mais.",
  foto: "/links/avatar.webp",
  instagram: "", // ex.: "taianmarques" (sem @) — vazio não mostra
};

const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=link-na-bio";

// href vazio = landing ainda não criada: o cartão aparece com "Em breve" e não é clicável.
// destaque = cartão com borda e brilho mais fortes (o principal da página).
type Item = { titulo: string; descricao: string; href: string; Icone: typeof MessageCircle; selo?: string; destaque?: boolean };

const PRODUTOS: Item[] = [
  { titulo: "Venda Escondida", descricao: "Recupere vendas esquecidas no WhatsApp, sem gastar mais com anúncios.", href: "/vendas-ia/dinheiro-parado", Icone: MessageCircle, selo: "Método R3", destaque: true },
  { titulo: "FluxVenda", descricao: "CRM com agente de IA no WhatsApp: atende, agenda e vende por você.", href: "/produtos/crm", Icone: Workflow, selo: "Plataforma" },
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

export const viewport = { themeColor: "#09090B", colorScheme: "dark" as const };

function comUtm(href: string) {
  return `${href}${href.includes("?") ? "&" : "?"}${UTM}`;
}

function Cartao({ item }: { item: Item }) {
  const { Icone } = item;
  const conteudo = (
    <>
      <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.06] text-[#E4E4E7]">
        <Icone size={20} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        {item.selo && (
          <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#FFFFFF]/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#D4D4D8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]/70" aria-hidden />{item.selo}
          </span>
        )}
        <span className="block text-base font-bold leading-snug text-[#FAFAFA]">{item.titulo}</span>
        <span className="mt-1 block text-sm leading-snug text-[#A1A1AA]">{item.descricao}</span>
      </span>
      {item.href ? (
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#D4D4D8] transition-colors group-hover:border-[#FFFFFF]/40 group-hover:text-[#FFFFFF]">
          <ArrowRight size={16} aria-hidden />
        </span>
      ) : (
        <span className="flex-shrink-0 rounded-full bg-[#FFFFFF]/[.06] px-2.5 py-1 text-[11px] font-medium text-[#A1A1AA]">Em breve</span>
      )}
    </>
  );
  const classe = `group flex items-center gap-4 rounded-2xl border p-4 ${item.destaque
    ? "border-[#FFFFFF]/20 bg-[linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.03))] shadow-[0_0_40px_-12px_rgba(255,255,255,.18)]"
    : "border-[#FFFFFF]/10 bg-[#FFFFFF]/[.03]"}`;
  return (
    <li>
      {item.href ? (
        <a
          href={comUtm(item.href)}
          className={`${classe} transition-[transform,border-color,background-color] hover:-translate-y-0.5 hover:border-[#FFFFFF]/25 hover:bg-[#FFFFFF]/[.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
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
      <h2 id={id} className="px-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#71717A]">{titulo}</h2>
      <ul className="mt-3 space-y-3">{itens.map(i => <Cartao key={i.titulo} item={i} />)}</ul>
    </section>
  );
}

export default function LinksPage() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#09090B] text-[#FAFAFA] [color-scheme:dark]">
      {/* Fundo: grade sutil + brilho branco atrás da foto */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-12rem] h-[26rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.09),transparent)]" />

      <div className="relative mx-auto w-full max-w-md px-4 pb-12 pt-12 sm:pt-16">
        <header className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PERFIL.foto}
            alt={PERFIL.nome}
            width={112}
            height={112}
            fetchPriority="high"
            className="mx-auto h-28 w-28 rounded-full object-cover ring-1 ring-[#FFFFFF]/25 ring-offset-4 ring-offset-[#09090B] shadow-[0_0_50px_-10px_rgba(255,255,255,.25)]"
          />
          <h1 className="mt-5 text-2xl font-extrabold tracking-[-0.02em]">{PERFIL.nome}</h1>
          {PERFIL.instagram && (
            <a href={`https://instagram.com/${PERFIL.instagram}`} className="mt-1 inline-block text-sm text-[#A1A1AA] hover:text-[#FFFFFF]">@{PERFIL.instagram}</a>
          )}
          <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-[#A1A1AA]">{PERFIL.bio}</p>
        </header>

        <Secao id="sec-produtos" titulo="Produtos" itens={PRODUTOS} />
        <Secao id="sec-servicos" titulo="Serviços" itens={SERVICOS} />

        <footer className="mt-12 text-center text-xs text-[#52525B]">© {new Date().getFullYear()} {PERFIL.nome}</footer>
      </div>
    </main>
  );
}
