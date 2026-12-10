import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  ArrowRight, Bot, Check, Compass, Megaphone, Plug, Settings2, Sparkles, TrendingUp, Users, Wallet,
} from "lucide-react";
import { fontesVendaEscondida } from "@/app/fontes-venda-escondida";

// Landing do programa "IA para Empresários" (/ia-para-empresarios). Mesmo visual da página de
// links da bio: escuro quente com destaque cobre/laranja. Textos enviados pelo Taian.
//
// INSCRICAO_HREF: destino de todos os botões da página. Por enquanto, WhatsApp do Taian com uma
// mensagem pronta (para saber que o contato veio desta página). Vazio = o botão da oferta aparece
// com "Inscrições em breve" e os demais levam até a oferta.
const WHATSAPP = "5584986374049";
const MENSAGEM_WHATSAPP = "Olá, Taian! Vi a página do programa IA para Empresários e Gestores e quero saber mais.";
const INSCRICAO_HREF = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;
const PRECO = "R$ 1.497,00";

export const metadata: Metadata = {
  title: "IA para Empresários e Gestores · Taian Marques",
  description: "Aprenda a utilizar IA para aumentar vendas, reduzir custos, automatizar processos e tomar melhores decisões empresariais.",
  openGraph: {
    title: "IA para Empresários e Gestores",
    description: "Aprenda a usar a inteligência artificial como vantagem competitiva para sua empresa.",
    images: [{ url: "/ia-para-empresarios/foto.webp", width: 760, height: 1000, alt: "Taian Marques" }],
  },
};

export const viewport = { themeColor: "#0C0907", colorScheme: "dark" as const };

const tituloFonte = "font-[family-name:var(--ve-titulo)] font-extrabold tracking-[-0.025em]";

function Etiqueta({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FB923C]">{children}</p>;
}

function Titulo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`${tituloFonte} text-balance text-[1.75rem] leading-[1.12] text-[#FAFAF9] sm:text-4xl ${className}`}>{children}</h2>;
}

function Laranja({ children }: { children: ReactNode }) {
  return <span className="text-[#FB923C]">{children}</span>;
}

function Secao({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative border-t border-[#FFFFFF]/[.06] ${className}`}>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:py-24">{children}</div>
    </section>
  );
}

function Botao({ texto, href = INSCRICAO_HREF || "#oferta", grande = false, className = "" }: { texto: string; href?: string; grande?: boolean; className?: string }) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#F97316] text-center font-bold text-[#1C0F07] shadow-[0_12px_40px_-12px_rgba(249,115,22,.7)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FB923C] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${grande ? "px-7 py-4 text-base sm:text-lg" : "px-6 py-3.5 text-[15px]"} ${className}`}
    >
      {texto} <ArrowRight size={grande ? 20 : 18} aria-hidden className="flex-shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </a>
  );
}

const RECURSOS = [
  { Icone: Bot, nome: "Agentes de IA", rotulo: "Agente", subtitulo: "Seus assistentes digitais", texto: "Crie agentes especializados em vendas, marketing, financeiro e gestão, capazes de executar tarefas e analisar informações.", papel: "executa" },
  { Icone: Sparkles, nome: "Skills", rotulo: "Skill", subtitulo: "Ensine a IA a trabalhar como sua empresa", texto: "Transforme seus métodos, processos e conhecimentos em habilidades reutilizáveis pela inteligência artificial.", papel: "orienta" },
  { Icone: Plug, nome: "MCP", rotulo: "MCP", subtitulo: "Conecte a IA aos sistemas da sua empresa", texto: "Integre a inteligência artificial a ferramentas, plataformas, documentos e fontes de dados compatíveis.", papel: "conecta" },
];

const AREAS = [
  { Icone: TrendingUp, titulo: "Comercial", texto: "Análise de vendas, identificação de oportunidades, follow-up, negociação e recuperação de clientes." },
  { Icone: Megaphone, titulo: "Marketing", texto: "Criação de campanhas, análise de anúncios, estratégias de aquisição e produção de conteúdo." },
  { Icone: Wallet, titulo: "Financeiro", texto: "Análise de relatórios, identificação de desperdícios, acompanhamento de custos e margens." },
  { Icone: Settings2, titulo: "Operacional", texto: "Padronização de processos, automação de tarefas e redução de retrabalho." },
  { Icone: Users, titulo: "Gestão de equipes", texto: "Treinamentos, acompanhamento de desempenho e organização de atividades." },
  { Icone: Compass, titulo: "Gestão estratégica", texto: "Planejamento, análise de cenários, indicadores e apoio à tomada de decisões." },
];

const METODO = [
  { titulo: "Questionar", texto: "Identifique por que cada processo existe." },
  { titulo: "Eliminar", texto: "Remova atividades que não geram valor." },
  { titulo: "Simplificar", texto: "Reduza a complexidade da operação." },
  { titulo: "Acelerar", texto: "Melhore a execução dos processos essenciais." },
  { titulo: "Automatizar", texto: "Aplique inteligência artificial onde ela pode gerar resultados." },
];

const MODULOS = [
  "Mentalidade empresarial na era da IA",
  "ChatGPT, Claude e principais ferramentas",
  "Criação de assistentes e agentes de IA",
  "IA aplicada a vendas e gestão comercial",
  "IA aplicada a marketing e aquisição",
  "IA aplicada à gestão financeira",
  "Automação de processos empresariais",
  "Plano de implementação de IA na sua empresa",
];

const RECEBE = [
  "Treinamento prático para empresários.",
  "Biblioteca de prompts empresariais.",
  "Modelos de agentes de inteligência artificial.",
  "Mapa de oportunidades de automação.",
  "Checklist de diagnóstico empresarial.",
  "Templates de análise comercial e financeira.",
  "Plano de implementação de IA.",
  "Encontros ao vivo para aplicação prática.",
];

const OFERTA_ITENS = [
  "4 encontros ao vivo",
  "4 semanas de implementação",
  "Biblioteca de prompts empresariais",
  "Modelos de agentes de IA",
  "Ferramentas e materiais práticos",
  "Plano de implementação personalizado",
  "Grupo de acompanhamento durante o programa",
];

export default function IaParaEmpresariosPage() {
  return (
    <div className={`${fontesVendaEscondida} min-h-dvh overflow-x-clip bg-[#0C0907] font-[family-name:var(--ve-texto)] text-[#FAFAF9] antialiased [color-scheme:dark]`}>
      {/* 01 — Topo */}
      <header className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(194,65,12,.3),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(251,146,60,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_65%)]" />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 md:pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-6">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/[.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FB923C]" aria-hidden /> IA para Empresários e Gestores
            </span>
            <h1 className={`${tituloFonte} mt-5 text-balance text-[2.1rem] leading-[1.06] sm:text-5xl lg:text-[3.4rem]`}>
              Aprenda a usar a inteligência artificial como <Laranja>vantagem competitiva</Laranja> para sua empresa.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#D6D3D1] sm:text-lg lg:mx-0">
              Aprenda a utilizar IA para aumentar vendas, reduzir custos, automatizar processos e tomar melhores decisões empresariais.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <Botao texto="Quero aplicar IA na minha empresa" grande className="w-full sm:w-auto" />
              <p className="text-sm text-[#A8A29E]">Sem programação. Sem conhecimento técnico. Foco em resultados reais.</p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[380px] lg:max-w-none lg:scale-[1.12] lg:origin-top">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_closest-side_at_50%_45%,#0C0907_62%,transparent_100%)]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ia-para-empresarios/foto.webp"
              alt="Taian Marques"
              width={760}
              height={1000}
              fetchPriority="high"
              className="relative h-auto w-full mix-blend-lighten [mask-image:radial-gradient(ellipse_closest-side_at_50%_45%,black_62%,transparent_100%)]"
            />
          </div>
        </div>
      </header>

      {/* 02 — Dor */}
      <Secao>
        <div className="mx-auto max-w-3xl">
          <Titulo>Sua empresa já utiliza inteligência artificial <Laranja>ou apenas conversa com ela?</Laranja></Titulo>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#D6D3D1]">
            <p>Existe uma grande diferença entre usar o ChatGPT para fazer perguntas e utilizar inteligência artificial para melhorar os resultados de uma empresa.</p>
            <p>Enquanto muitos empresários utilizam IA apenas para criar textos, outros já conseguem aplicá-la para analisar indicadores, identificar desperdícios, recuperar oportunidades comerciais e automatizar tarefas operacionais.</p>
          </div>
          <p className={`${tituloFonte} mt-8 border-l-2 border-[#F97316] pl-4 text-xl leading-snug text-[#FAFAF9] sm:text-2xl`}>
            O problema não é a falta de ferramentas. É não saber onde e como aplicá-las.
          </p>
        </div>
      </Secao>

      {/* 02b — Recursos: agentes, skills e MCP */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Pare de apenas conversar com a IA. <Laranja>Comece a trabalhar com ela.</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Conheça três recursos que permitem transformar a inteligência artificial em uma aliada da gestão empresarial.</p>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {RECURSOS.map(({ Icone, nome, subtitulo, texto }) => (
            <li key={nome} className="flex flex-col rounded-2xl border border-[#F97316]/30 bg-[linear-gradient(180deg,rgba(124,45,18,.28),rgba(28,16,10,.55))] p-6 shadow-[0_0_40px_-16px_rgba(249,115,22,.45)]">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F97316]/40 bg-[#F97316]/[.12] text-[#FB923C]"><Icone size={22} aria-hidden /></span>
              <h3 className={`${tituloFonte} mt-5 text-2xl text-[#FAFAF9]`}>{nome}</h3>
              <p className="mt-1 text-[15px] font-semibold text-[#FB923C]">{subtitulo}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#D6D3D1]">{texto}</p>
            </li>
          ))}
        </ul>
        {/* Como se complementam */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-5 text-center sm:p-6">
          <div aria-hidden className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
            {RECURSOS.map((r, i) => (
              <span key={r.nome} className="inline-flex items-center gap-2">
                {i > 0 && <span className="text-[#57534E]">+</span>}
                <span className="rounded-full border border-[#F97316]/40 bg-[#F97316]/[.08] px-3 py-1 text-[#FB923C]">{r.rotulo} {r.papel}</span>
              </span>
            ))}
          </div>
          <p className="mt-4 text-[17px] leading-relaxed text-[#FAFAF9]">Esses três recursos são complementares: o agente executa, a Skill orienta como executar e o MCP conecta a ferramentas e informações externas.</p>
        </div>
      </Secao>

      {/* 03 — Áreas */}
      <Secao>
        <Titulo className="mx-auto max-w-3xl text-center">Imagine ter inteligência artificial trabalhando em <Laranja>diferentes áreas da sua empresa.</Laranja></Titulo>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className="rounded-2xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F97316]/40 bg-[#F97316]/[.12] text-[#FB923C]"><Icone size={20} aria-hidden /></span>
              <h3 className="mt-4 text-lg font-bold text-[#FAFAF9]">{titulo}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#A8A29E]">{texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      {/* 04 — Método */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Método IA na Prática</Etiqueta>
          <Titulo className="mt-4">Da inteligência artificial à <Laranja>inteligência empresarial.</Laranja></Titulo>
        </div>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {METODO.map((m, i) => (
            <li key={m.titulo} className={`rounded-2xl border p-5 ${i === METODO.length - 1 ? "border-[#F97316]/40 bg-[linear-gradient(180deg,rgba(124,45,18,.35),rgba(28,16,10,.6))] shadow-[0_0_40px_-14px_rgba(249,115,22,.5)]" : "border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025]"}`}>
              <span className={`${tituloFonte} text-3xl text-[#FB923C]`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold text-[#FAFAF9]">{m.titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{m.texto}</p>
            </li>
          ))}
        </ol>
        <p className={`${tituloFonte} mx-auto mt-12 max-w-3xl text-balance text-center text-xl leading-snug text-[#FAFAF9] sm:text-2xl`}>
          Automatizar um processo inútil não resolve nada. <Laranja>Só faz o erro acontecer mais rápido.</Laranja>
        </p>
      </Secao>

      {/* 05 — O que vai aprender */}
      <Secao>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <Titulo>O que você <Laranja>vai aprender</Laranja></Titulo>
            <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">O objetivo é que o empresário termine o programa sabendo identificar, priorizar e implementar oportunidades de aplicação de IA no próprio negócio.</p>
          </div>
          <ol className="divide-y divide-[#FFFFFF]/[.08] border-y border-[#FFFFFF]/[.08]">
            {MODULOS.map((m, i) => (
              <li key={m} className="flex items-baseline gap-5 py-4">
                <span className={`${tituloFonte} w-8 flex-shrink-0 text-lg tabular-nums text-[#FB923C]`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[17px] font-medium leading-snug text-[#FAFAF9]">{m}</span>
              </li>
            ))}
          </ol>
        </div>
      </Secao>

      {/* 06 — O que recebe */}
      <Secao>
        <Titulo className="mx-auto max-w-3xl text-center">Mais do que conhecimento. <Laranja>Ferramentas para aplicar.</Laranja></Titulo>
        <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
          {RECEBE.map(t => (
            <li key={t} className="flex items-start gap-3 rounded-xl border border-[#FFFFFF]/[.08] bg-[#FFFFFF]/[.025] p-4 text-[16px] text-[#FAFAF9]">
              <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#F97316] text-[#1C0F07]"><Check size={14} strokeWidth={3} aria-hidden /></span>{t}
            </li>
          ))}
        </ul>
      </Secao>

      {/* 07 — Para quem */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Para quem é <Laranja>o programa?</Laranja></Titulo>
          <p className="mt-6 text-lg leading-relaxed text-[#D6D3D1]">Para empresários, gestores, líderes e profissionais que querem aumentar a eficiência de suas empresas sem necessariamente ampliar a estrutura operacional.</p>
          <p className="mt-4 text-lg leading-relaxed text-[#FAFAF9]">Não é necessário saber programar, dominar tecnologia ou ter experiência prévia com inteligência artificial.</p>
        </div>
      </Secao>

      {/* 08 — Especialista */}
      <Secao>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] md:gap-14">
          <div className="relative mx-auto w-full max-w-[280px]">
            <div aria-hidden className="absolute inset-4 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,.3),transparent)] blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ia-para-empresarios/especialista.webp" alt="Taian Marques" width={640} height={780} loading="lazy" decoding="async" className="relative aspect-[640/780] w-full rounded-3xl object-cover ring-1 ring-[#F97316]/40" />
          </div>
          <div>
            <Etiqueta>Sobre o especialista</Etiqueta>
            <Titulo className="mt-4">Quem vai conduzir <Laranja>sua transformação?</Laranja></Titulo>
            <p className="mt-5 text-lg font-bold text-[#FAFAF9]">Taian Marques <span className="font-medium text-[#A8A29E]">— Fundador do FluxVenda</span></p>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-[#D6D3D1]">
              <p>Atuação em estratégia comercial, gestão de vendas, processos, automações e inteligência artificial aplicada a negócios.</p>
              <p>Minha atuação é voltada à resolução de problemas reais de empresas, integrando estratégia, processos e tecnologia para aumentar vendas, melhorar margens e gerar recorrência.</p>
              <p>Mais do que ensinar ferramentas, meu objetivo é ensinar empresários a identificar onde a tecnologia pode gerar valor dentro de suas operações.</p>
            </div>
          </div>
        </div>
      </Secao>

      {/* 09 — Oferta */}
      <Secao id="oferta">
        <div className="mx-auto max-w-xl overflow-hidden rounded-3xl border border-[#F97316]/40 bg-[linear-gradient(180deg,rgba(124,45,18,.4),rgba(28,16,10,.7))] shadow-[0_0_70px_-20px_rgba(249,115,22,.55)]">
          <div className="p-6 text-center sm:p-9">
            <Etiqueta>Programa de implementação</Etiqueta>
            <h2 className={`${tituloFonte} mt-3 text-3xl text-[#FAFAF9] sm:text-4xl`}>IA para Empresários e Gestores</h2>
            <p className="mt-2 text-[17px] text-[#D6D3D1]">Da estratégia à aplicação prática no seu negócio.</p>
            <ul className="mx-auto mt-7 max-w-sm space-y-3 text-left">
              {OFERTA_ITENS.map(t => (
                <li key={t} className="flex items-start gap-3 text-[16px] text-[#FAFAF9]">
                  <Check size={18} strokeWidth={3} aria-hidden className="mt-0.5 flex-shrink-0 text-[#FB923C]" />{t}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-[#FFFFFF]/10 pt-7">
              <p className="text-sm text-[#A8A29E]">Investimento para a primeira turma</p>
              <p className={`${tituloFonte} mt-1 whitespace-nowrap text-[2.5rem] text-[#FAFAF9] min-[380px]:text-5xl sm:text-6xl`}>{PRECO}</p>
              {INSCRICAO_HREF ? (
                <Botao texto="QUERO PARTICIPAR DO PROGRAMA" href={INSCRICAO_HREF} grande className="mt-7 w-full" />
              ) : (
                <div className="mt-7">
                  <span aria-disabled="true" className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#F97316]/30 px-6 py-4 text-base font-bold text-[#FED7AA]">
                    QUERO PARTICIPAR DO PROGRAMA <ArrowRight size={20} aria-hidden />
                  </span>
                  <p className="mt-2 text-xs text-[#A8A29E]">Inscrições em breve</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Secao>

      {/* 10 — Fechamento */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Sua empresa não precisa de mais ferramentas. <Laranja>Precisa saber utilizar melhor a inteligência artificial.</Laranja></Titulo>
          <p className="mt-5 text-lg text-[#D6D3D1]">Aprenda a transformar IA em vendas, produtividade, economia e melhores decisões.</p>
          <div className="mt-8 flex justify-center"><Botao texto="Quero aplicar IA no meu negócio" grande className="w-full sm:w-auto" /></div>
        </div>
      </Secao>

      <footer className="border-t border-[#FFFFFF]/[.06] px-4 py-10 text-center text-xs text-[#57534E]">
        © {new Date().getFullYear()} Taian Marques · FluxVenda
      </footer>
    </div>
  );
}
