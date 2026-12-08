import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle, Workflow } from "lucide-react";

// Link da bio do Instagram (/links): perfil pessoal + produtos + serviços, cada um levando para a
// sua landing. Tudo editável nas constantes abaixo. Todo link sai com UTM de Instagram/bio, que as
// landings repassam ao checkout. Seção de serviços aparece quando SERVICOS tiver itens.

const PERFIL = {
  nome: "Taian Marques",
  bio: "Vendas, inteligência artificial e WhatsApp para empresas que querem vender mais.",
  foto: "/links/avatar.webp",
  instagram: "", // ex.: "taianmarques" (sem @) — vazio não mostra
};

const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=link-na-bio";

type Item = {
  titulo: string;
  descricao: string;
  href: string;
  cor: string; // cor da marca (destaque do cartão)
  Icone: typeof MessageCircle;
  selo?: string;
};

const PRODUTOS: Item[] = [
  {
    titulo: "Venda Escondida",
    descricao: "Recupere vendas esquecidas no WhatsApp em 3 passos, sem gastar mais com anúncios.",
    href: "/vendas-ia/dinheiro-parado",
    cor: "#4ADE80",
    Icone: MessageCircle,
    selo: "Método R3",
  },
  {
    titulo: "FluxVenda",
    descricao: "CRM com agente de IA no WhatsApp: atende, agenda e vende por você.",
    href: "/produtos/crm",
    cor: "#60A5FA",
    Icone: Workflow,
    selo: "Plataforma",
  },
];

// Serviços realizados — preencher quando houver a lista (cada um com a sua landing)
const SERVICOS: Item[] = [];

export const metadata: Metadata = {
  title: `${PERFIL.nome} · Links`,
  description: PERFIL.bio,
  openGraph: { title: PERFIL.nome, description: PERFIL.bio, images: [{ url: PERFIL.foto, width: 320, height: 320, alt: PERFIL.nome }] },
};

export const viewport = { themeColor: "#0B0D0C", colorScheme: "dark" as const };

function comUtm(href: string) {
  return `${href}${href.includes("?") ? "&" : "?"}${UTM}`;
}

function Cartao({ item }: { item: Item }) {
  const { Icone } = item;
  return (
    <li>
      <a
        href={comUtm(item.href)}
        className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] p-4 transition-[transform,border-color,background-color] hover:-translate-y-0.5 hover:bg-[#FFFFFF]/[.07] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        style={{ ["--cor" as string]: item.cor, outlineColor: item.cor }}
      >
        <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-[var(--cor)]" />
        <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: `${item.cor}1F`, color: item.cor }}>
          <Icone size={22} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-[17px] font-bold leading-snug text-[#FFFFFF]">{item.titulo}</span>
            {item.selo && <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ backgroundColor: `${item.cor}1F`, color: item.cor }}>{item.selo}</span>}
          </span>
          <span className="mt-1 block text-sm leading-snug text-[#D1D5DB]">{item.descricao}</span>
        </span>
        <ArrowUpRight size={20} aria-hidden className="flex-shrink-0 text-[#9CA3AF] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--cor)] motion-reduce:transition-none" />
      </a>
    </li>
  );
}

function Secao({ titulo, itens }: { titulo: string; itens: Item[] }) {
  if (itens.length === 0) return null;
  return (
    <section aria-labelledby={`sec-${titulo}`} className="mt-8">
      <h2 id={`sec-${titulo}`} className="px-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">{titulo}</h2>
      <ul className="mt-3 space-y-3">{itens.map(i => <Cartao key={i.titulo} item={i} />)}</ul>
    </section>
  );
}

export default function LinksPage() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#0B0D0C] text-[#FFFFFF] [color-scheme:dark]">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-14rem] h-[28rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(74,222,128,.12),transparent)]" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-12 pt-12 sm:pt-16">
        <header className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PERFIL.foto}
            alt={PERFIL.nome}
            width={112}
            height={112}
            fetchPriority="high"
            className="mx-auto h-28 w-28 rounded-full object-cover ring-2 ring-[#FFFFFF]/15 ring-offset-4 ring-offset-[#0B0D0C]"
          />
          <h1 className="mt-5 text-2xl font-extrabold tracking-[-0.02em]">{PERFIL.nome}</h1>
          {PERFIL.instagram && (
            <a href={`https://instagram.com/${PERFIL.instagram}`} className="mt-1 inline-block text-sm text-[#9CA3AF] hover:text-[#FFFFFF]">@{PERFIL.instagram}</a>
          )}
          <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-[#D1D5DB]">{PERFIL.bio}</p>
        </header>

        <Secao titulo="Produtos" itens={PRODUTOS} />
        <Secao titulo="Serviços" itens={SERVICOS} />

        <footer className="mt-12 text-center text-xs text-[#6B7280]">© {new Date().getFullYear()} {PERFIL.nome}</footer>
      </div>
    </main>
  );
}
