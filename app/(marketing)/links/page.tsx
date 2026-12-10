import type { Metadata } from "next";
import { ArrowRight, Bot, Briefcase, ClipboardCheck, GraduationCap, Handshake, MessageCircle, Rocket, Users, Workflow } from "lucide-react";
import { linkWhatsapp } from "../_marca-taian/ui";

// Link da bio do Instagram (/links): perfil pessoal, serviços principais, bloco de workshops e
// treinamentos, e produtos — cada item levando para a sua landing. Tudo editável nas constantes
// abaixo. Todo link sai com UTM de Instagram/bio. Visual escuro quente com destaque cobre/laranja.
// href vazio = landing ainda não criada: o item aparece "Em breve" e não é clicável.

const PERFIL = {
  nome: "Taian Marques",
  bio: "Ajudo empresas a vender mais, reduzir custos e aumentar a lucratividade com estratégia comercial, processos e inteligência artificial.",
  foto: "/links/avatar.webp",
  instagram: "", // ex.: "taianmarques" (sem @) — vazio não mostra
};

const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=link-na-bio";

type Item = {
  titulo: string;
  descricao?: string; // vazio = cartão só com título
  href: string;
  Icone: typeof MessageCircle;
  selo?: string;
  cta?: string; // texto do botão (sem cta, só a seta)
  destaque?: boolean; // borda e brilho cobre
};

// Cartões principais
const PRINCIPAIS: Item[] = [
  {
    titulo: "Diagnóstico comercial",
    descricao: "Descubra onde sua empresa está perdendo dinheiro, quais oportunidades não estão sendo aproveitadas e o que fazer nos próximos 90 dias para melhorar seus resultados.",
    href: linkWhatsapp("Olá, Taian! Vi seu link na bio e quero solicitar um diagnóstico comercial da minha empresa."),
    Icone: ClipboardCheck, destaque: true, cta: "Solicitar diagnóstico",
  },
  {
    titulo: "Me tenha na sua operação comercial",
    descricao: "Atuo diretamente na sua empresa, estruturando estratégias de aquisição de clientes, processos, equipes, tecnologia e inteligência artificial para aumentar vendas, margem e recorrência.",
    href: "/maquina-de-vendas", Icone: Rocket, destaque: true,
  },
  {
    titulo: "Implantação de IA para Empresas",
    descricao: "Implemente inteligência artificial nos setores da sua empresa para automatizar processos, reduzir custos operacionais, aumentar a produtividade e melhorar os resultados.",
    href: "/implantacao-ia", Icone: Bot, destaque: true,
  },
];

// Bloco separado: workshops e treinamentos
const WORKSHOPS = {
  titulo: "Workshops e treinamentos",
  itens: [
    {
      titulo: "IA para empresários e gestores",
      href: "/ia-para-empresarios", Icone: Briefcase, cta: "Conhecer o programa",
    },
    {
      titulo: "IA para equipes",
      href: "/ia-para-equipes", Icone: Users, cta: "Solicitar treinamento personalizado",
    },
    {
      titulo: "Treinamento de Vendas",
      descricao: "Desenvolva uma equipe comercial de alta performance, preparada para negociar, contornar objeções, aumentar a conversão e vender mais.",
      href: linkWhatsapp("Olá, Taian! Vi seu link na bio e quero saber mais sobre o Treinamento de Vendas para minha equipe."),
      Icone: Handshake,
    },
  ] satisfies Item[],
};

const PRODUTOS: Item[] = [
  { titulo: "Venda Escondida", descricao: "Recupere vendas esquecidas no WhatsApp, sem gastar mais com anúncios.", href: "/vendas-ia/dinheiro-parado", Icone: MessageCircle, selo: "Método R3" },
  { titulo: "FluxVenda", descricao: "CRM com agente de IA no WhatsApp: atende, agenda e vende por você.", href: "/produtos/crm", Icone: Workflow, selo: "Plataforma" },
];

export const metadata: Metadata = {
  title: `${PERFIL.nome} · Links`,
  description: PERFIL.bio,
  openGraph: { title: PERFIL.nome, description: PERFIL.bio, images: [{ url: PERFIL.foto, width: 320, height: 320, alt: PERFIL.nome }] },
};

export const viewport = { themeColor: "#0C0907", colorScheme: "dark" as const };

function comUtm(href: string) {
  if (href.startsWith("http")) return href; // link externo (WhatsApp) vai sem UTM
  return `${href}${href.includes("?") ? "&" : "?"}${UTM}`;
}

function EmBreve() {
  return <span className="flex-shrink-0 rounded-full border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-2.5 py-1 text-[11px] font-medium text-[#A8A29E]">Em breve</span>;
}

// Botão de texto (CTA) dentro do cartão
function BotaoCta({ texto, ativo }: { texto: string; ativo: boolean }) {
  return (
    <span className="mt-3 flex flex-wrap items-center gap-2">
      <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-semibold ${ativo ? "border-[#F97316]/50 text-[#FB923C] group-hover:bg-[#F97316]/15" : "border-[#FFFFFF]/12 text-[#A8A29E]"}`}>
        {texto} <ArrowRight size={14} aria-hidden />
      </span>
      {!ativo && <span className="text-[11px] font-medium text-[#78716C]">Em breve</span>}
    </span>
  );
}

function Cartao({ item }: { item: Item }) {
  const { Icone } = item;
  const d = item.destaque;
  const ativo = Boolean(item.href);
  const conteudo = (
    <>
      <span className={`flex h-12 w-12 flex-shrink-0 items-center justify-center self-start rounded-xl border ${d ? "border-[#F97316]/40 bg-[#F97316]/[.12]" : "border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04]"} text-[#FB923C]`}>
        <Icone size={20} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        {item.selo && (
          <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-[#F97316]/[.08] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FB923C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FB923C]" aria-hidden />{item.selo}
          </span>
        )}
        <span className={`block font-bold leading-snug text-[#FAFAF9] ${d ? "text-[17px]" : "text-base"}`}>{item.titulo}</span>
        {item.descricao && <span className="mt-1 block text-sm leading-snug text-[#A8A29E]">{item.descricao}</span>}
        {item.cta && <BotaoCta texto={item.cta} ativo={ativo} />}
        {!item.cta && !ativo && <span className="mt-3 inline-block"><EmBreve /></span>}
      </span>
      {!item.cta && (ativo ? (
        <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${d ? "border-[#F97316]/50 text-[#FB923C] group-hover:bg-[#F97316]/15" : "border-[#FFFFFF]/15 text-[#D6D3D1] group-hover:border-[#F97316]/50 group-hover:text-[#FB923C]"}`}>
          <ArrowRight size={16} aria-hidden />
        </span>
      ) : null)}
    </>
  );
  const classe = `group flex items-center gap-4 rounded-2xl border p-4 ${d
    ? "border-[#F97316]/35 bg-[linear-gradient(180deg,rgba(124,45,18,.35),rgba(28,16,10,.6))] shadow-[0_0_40px_-12px_rgba(249,115,22,.45)]"
    : "border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025]"}`;
  return (
    <li>
      {ativo ? (
        <a
          href={comUtm(item.href)}
          {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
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

function TituloSecao({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="px-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#78716C]">{children}</h2>;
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

        {/* Serviços principais */}
        <section aria-label="Serviços principais" className="mt-8">
          <ul className="space-y-3">{PRINCIPAIS.map(i => <Cartao key={i.titulo} item={i} />)}</ul>
        </section>

        {/* Workshops e treinamentos */}
        <section aria-labelledby="sec-workshops" className="mt-10 rounded-3xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.02] p-4">
          <div className="flex items-center gap-3 px-1 pt-1">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-[#F97316]/40 bg-[#F97316]/[.12] text-[#FB923C]">
              <GraduationCap size={19} aria-hidden />
            </span>
            <h2 id="sec-workshops" className="min-w-0 text-lg font-bold leading-snug text-[#FAFAF9]">{WORKSHOPS.titulo}</h2>
          </div>
          <ul className="mt-4 space-y-3">{WORKSHOPS.itens.map(i => <Cartao key={i.titulo} item={i} />)}</ul>
        </section>

        {/* Produtos */}
        <section aria-labelledby="sec-produtos" className="mt-10">
          <TituloSecao id="sec-produtos">Produtos</TituloSecao>
          <ul className="mt-3 space-y-3">{PRODUTOS.map(i => <Cartao key={i.titulo} item={i} />)}</ul>
        </section>

        <footer className="mt-12 text-center text-xs text-[#57534E]">© {new Date().getFullYear()} {PERFIL.nome}</footer>
      </div>
    </main>
  );
}
