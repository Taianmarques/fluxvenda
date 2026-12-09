import type { Metadata } from "next";
import {
  ArrowRight, Bot, Brain, Check, Clock, FileText, Handshake, Headset, ListChecks, Megaphone, PiggyBank, Plug, Settings2,
  ShieldCheck, Sparkles, Target, TrendingUp, UserPlus, Wallet, Workflow, X,
} from "lucide-react";
import { fontesVendaEscondida } from "@/app/fontes-venda-escondida";
import {
  Botao, Etiqueta, FotoTopo, FundoTopo, Laranja, Rodape, Secao, Selo, Titulo, cartao, cartaoDestaque, iconeCaixa, linkWhatsapp,
  tituloFonte,
} from "../_marca-taian/ui";

// Landing "IA para Equipes" (/ia-para-equipes): treinamento corporativo. Mesmo visual da landing IA
// para Empresários. Textos enviados pelo Taian. Todos os botões levam ao WhatsApp com mensagem pronta.

const WHATSAPP = linkWhatsapp("Olá, Taian! Vi a página do treinamento IA para Equipes e quero solicitar uma proposta para minha empresa.");

export const metadata: Metadata = {
  title: "IA para Equipes · Treinamento corporativo · Taian Marques",
  description: "Capacite seus colaboradores para utilizar IA nas atividades do dia a dia, reduzir tarefas manuais, otimizar processos e entregar melhores resultados.",
  openGraph: {
    title: "IA para Equipes · Treinamento corporativo",
    description: "Transforme sua equipe em uma equipe de alta produtividade com inteligência artificial.",
    images: [{ url: "/ia-para-equipes/foto.webp", width: 760, height: 1000, alt: "Taian Marques" }],
  },
};

export const viewport = { themeColor: "#0C0907", colorScheme: "dark" as const };

const BENEFICIOS = [
  { Icone: Clock, titulo: "Economia de tempo", texto: "Reduza o tempo gasto em tarefas manuais e repetitivas." },
  { Icone: TrendingUp, titulo: "Mais produtividade", texto: "Aumente a capacidade de entrega dos seus colaboradores." },
  { Icone: PiggyBank, titulo: "Redução de custos", texto: "Identifique oportunidades de economia operacional." },
  { Icone: ListChecks, titulo: "Padronização", texto: "Estabeleça métodos e padrões de execução." },
  { Icone: Sparkles, titulo: "Mais autonomia", texto: "Capacite colaboradores para resolver problemas com maior independência." },
  { Icone: Target, titulo: "Melhores resultados", texto: "Direcione a energia da equipe para atividades que geram valor." },
];

const DEPARTAMENTOS = [
  { Icone: Handshake, titulo: "Comercial e vendas", texto: "Atendimento, qualificação, negociação, follow-up, propostas comerciais e recuperação de clientes." },
  { Icone: Megaphone, titulo: "Marketing", texto: "Planejamento de campanhas, criação de conteúdo, análise de anúncios e pesquisas de mercado." },
  { Icone: Wallet, titulo: "Financeiro", texto: "Análise de relatórios, organização de informações, acompanhamento de despesas e indicadores." },
  { Icone: UserPlus, titulo: "Recursos humanos", texto: "Recrutamento, integração de colaboradores, treinamentos e desenvolvimento de competências." },
  { Icone: FileText, titulo: "Administrativo", texto: "Elaboração de documentos, relatórios, organização de informações e comunicação interna." },
  { Icone: Headset, titulo: "Atendimento e SAC", texto: "Padronização de respostas, análise de reclamações e melhoria da experiência do cliente." },
  { Icone: Settings2, titulo: "Operacional", texto: "Mapeamento de processos, criação de procedimentos, checklists e identificação de gargalos." },
];

const ALEM = [
  { Icone: Brain, titulo: "Engenharia de contexto", texto: "Aprenda a fornecer informações e instruções para obter respostas mais precisas." },
  { Icone: Sparkles, titulo: "Skills empresariais", texto: "Transforme os processos e conhecimentos da empresa em habilidades reutilizáveis pela IA." },
  { Icone: Bot, titulo: "Agentes de IA", texto: "Crie assistentes especializados nas atividades de cada departamento." },
  { Icone: Plug, titulo: "MCP e integrações", texto: "Conecte a IA a ferramentas, documentos e sistemas compatíveis utilizados pela equipe." },
  { Icone: Workflow, titulo: "Automações", texto: "Simplifique fluxos de trabalho e reduza atividades repetitivas." },
  { Icone: ShieldCheck, titulo: "Segurança e governança", texto: "Estabeleça boas práticas, proteção de dados, permissões e regras de utilização da IA." },
];

const ANTES_DEPOIS: [string, string][] = [
  ["Relatórios elaborados manualmente", "Relatórios auxiliados por IA"],
  ["Cada colaborador trabalha de uma forma", "Processos e Skills padronizados"],
  ["Informações espalhadas", "Conhecimento organizado e acessível"],
  ["Follow-ups esquecidos", "Rotinas comerciais assistidas por IA"],
  ["Tarefas repetitivas", "Fluxos de trabalho simplificados"],
  ["Dependência constante do gestor", "Maior autonomia dos colaboradores"],
  ["IA utilizada apenas para textos", "IA integrada às rotinas de trabalho"],
];

const METODOLOGIA = [
  { titulo: "Diagnóstico", texto: "Entendemos a realidade da empresa, os departamentos e as principais dificuldades da equipe." },
  { titulo: "Mapeamento", texto: "Identificamos tarefas, processos e oportunidades de aplicação de inteligência artificial." },
  { titulo: "Personalização", texto: "Desenvolvemos o treinamento de acordo com as necessidades da operação." },
  { titulo: "Capacitação prática", texto: "Treinamos os colaboradores utilizando situações reais do cotidiano da empresa." },
  { titulo: "Plano de aplicação", texto: "Definimos as próximas ações para incorporar a IA às rotinas de trabalho." },
];

const FORMATOS = [
  { nome: "Workshop corporativo", duracao: "4 horas", texto: "Introdução prática à IA, ferramentas e aplicações no cotidiano empresarial." },
  { nome: "Imersão corporativa", duracao: "8 horas", texto: "Aplicações práticas por departamento, Skills, agentes e integrações." },
  { nome: "Programa de capacitação empresarial", duracao: "4 semanas", texto: "Treinamento aprofundado, encontros práticos, acompanhamento e desenvolvimento de soluções específicas para a operação.", destaque: true },
];

export default function IaParaEquipesPage() {
  return (
    <div className={`${fontesVendaEscondida} min-h-dvh overflow-x-clip bg-[#0C0907] font-[family-name:var(--ve-texto)] text-[#FAFAF9] antialiased [color-scheme:dark]`}>
      {/* 01 — Primeira dobra */}
      <header className="relative overflow-hidden">
        <FundoTopo />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 md:pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-6">
          <div className="text-center lg:text-left">
            <Selo>Treinamento corporativo</Selo>
            <h1 className={`${tituloFonte} mt-5 text-balance text-[2.05rem] leading-[1.07] sm:text-5xl lg:text-[3.2rem]`}>
              Transforme sua equipe em uma equipe de <Laranja>alta produtividade</Laranja> com inteligência artificial.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#D6D3D1] sm:text-lg lg:mx-0">
              Capacite seus colaboradores para utilizar IA nas atividades do dia a dia, reduzir tarefas manuais, otimizar processos e entregar melhores resultados.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 lg:items-start">
              <Botao texto="SOLICITAR TREINAMENTO PARA MINHA EQUIPE" href={WHATSAPP} grande className="w-full sm:w-auto" />
              <p className="text-sm text-[#A8A29E]">Treinamento personalizado para a realidade da sua empresa.</p>
              <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {["Mais produtividade", "Menos retrabalho", "Mais resultados"].map(t => (
                  <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-3 py-1.5 text-sm font-medium text-[#FAFAF9]">
                    <Check size={14} strokeWidth={3} aria-hidden className="text-[#FB923C]" />{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <FotoTopo src="/ia-para-equipes/foto.webp" alt="Taian Marques" width={760} height={1000} />
        </div>
      </header>

      {/* 02 — Problema */}
      <Secao>
        <div className="mx-auto max-w-3xl">
          <Titulo>Quanto tempo sua equipe perde realizando tarefas que <Laranja>poderiam ser simplificadas com IA?</Laranja></Titulo>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#D6D3D1]">
            <p>Todos os dias, seus colaboradores gastam horas realizando atividades repetitivas, analisando documentos, elaborando relatórios, respondendo clientes e organizando informações.</p>
            <p>Enquanto isso, atividades realmente estratégicas ficam em segundo plano.</p>
            <p>O problema não é necessariamente a falta de profissionais. É a forma como o trabalho está sendo executado.</p>
          </div>
          <p className={`${tituloFonte} mt-8 border-l-2 border-[#F97316] pl-4 text-xl leading-snug text-[#FAFAF9] sm:text-2xl`}>
            Antes de aumentar sua equipe, aumente a capacidade produtiva dela.
          </p>
        </div>
      </Secao>

      {/* 03 — Benefícios */}
      <Secao>
        <Titulo className="mx-auto max-w-3xl text-center">Mais capacidade de execução <Laranja>com a estrutura que você já possui.</Laranja></Titulo>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFICIOS.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className={`${cartao} p-5`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <h3 className="mt-4 text-lg font-bold text-[#FAFAF9]">{titulo}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#A8A29E]">{texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      {/* 04 — Por departamento */}
      <Secao>
        <Titulo className="mx-auto max-w-3xl text-center">Inteligência artificial aplicada à <Laranja>realidade de cada setor</Laranja> da sua empresa.</Titulo>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTAMENTOS.map(({ Icone, titulo, texto }, i) => (
            <li key={titulo} className={`${cartao} flex gap-4 p-5 ${i === DEPARTAMENTOS.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-[#FAFAF9]">{titulo}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </Secao>

      {/* 05 — Além do ChatGPT */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Muito além de aprender a usar o ChatGPT</Etiqueta>
          <Titulo className="mt-4">Ensine sua equipe a trabalhar com inteligência artificial, <Laranja>e não apenas conversar com ela.</Laranja></Titulo>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ALEM.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className={`${cartaoDestaque} p-6`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <h3 className={`${tituloFonte} mt-4 text-xl text-[#FAFAF9]`}>{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#D6D3D1]">{texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      {/* 06 — Antes e depois */}
      <Secao>
        <Titulo className="text-center">Uma nova <Laranja>maneira de trabalhar.</Laranja></Titulo>
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-[#FFFFFF]/[.08]">
          <div className="hidden grid-cols-2 sm:grid">
            <p className="bg-[#FFFFFF]/[.03] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#A8A29E]">Antes do treinamento</p>
            <p className="bg-[#F97316]/[.1] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">Depois do treinamento</p>
          </div>
          <ul className="divide-y divide-[#FFFFFF]/[.08]">
            {ANTES_DEPOIS.map(([antes, depois]) => (
              <li key={antes} className="grid sm:grid-cols-2">
                <p className="flex items-start gap-2.5 px-5 pb-1.5 pt-4 text-[15px] text-[#A8A29E] sm:py-4">
                  <X size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[#78716C]" /><span><span className="sr-only">Antes: </span>{antes}</span>
                </p>
                <p className="flex items-start gap-2.5 px-5 pb-4 pt-1.5 text-[15px] font-semibold text-[#FAFAF9] sm:bg-[#F97316]/[.05] sm:py-4">
                  <ArrowRight size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[#FB923C]" /><span><span className="sr-only">Depois: </span>{depois}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-[#78716C]">Resultados esperados, sujeitos à aplicação prática e à maturidade dos processos da empresa.</p>
      </Secao>

      {/* 07 — Metodologia */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Nossa metodologia</Etiqueta>
          <Titulo className="mt-4">Não é um treinamento genérico. <Laranja>É inteligência artificial aplicada ao seu negócio.</Laranja></Titulo>
        </div>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {METODOLOGIA.map((m, i) => (
            <li key={m.titulo} className={`${cartao} p-5`}>
              <span className={`${tituloFonte} text-3xl text-[#FB923C]`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold text-[#FAFAF9]">{m.titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{m.texto}</p>
            </li>
          ))}
        </ol>
      </Secao>

      {/* 08 — Formatos */}
      <Secao>
        <Titulo className="text-center">Formatos de <Laranja>treinamento</Laranja></Titulo>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {FORMATOS.map(f => (
            <li key={f.nome} className={`${f.destaque ? cartaoDestaque : cartao} flex flex-col p-6`}>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-[#F97316]/[.08] px-3 py-1 text-sm font-semibold text-[#FB923C]">
                <Clock size={14} aria-hidden /> {f.duracao}
              </span>
              <h3 className={`${tituloFonte} mt-4 text-xl text-[#FAFAF9]`}>{f.nome}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#D6D3D1]">{f.texto}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-[15px] text-[#A8A29E]">Treinamentos presenciais ou online, personalizados conforme o número de colaboradores, departamentos e objetivos da empresa.</p>
      </Secao>

      {/* 09 — Quem conduz */}
      <Secao>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] md:gap-14">
          <div className="relative mx-auto w-full max-w-[280px]">
            <div aria-hidden className="absolute inset-4 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,.3),transparent)] blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ia-para-equipes/especialista.webp" alt="Taian Marques" width={640} height={780} loading="lazy" decoding="async" className="relative aspect-[640/780] w-full rounded-3xl object-cover ring-1 ring-[#F97316]/40" />
          </div>
          <div>
            <Etiqueta>Quem conduz o treinamento</Etiqueta>
            <p className={`${tituloFonte} mt-4 text-3xl text-[#FAFAF9]`}>Taian Marques</p>
            <p className="mt-1 text-lg font-medium text-[#FB923C]">Fundador do FluxVenda</p>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-[#D6D3D1]">
              <p>Especialista em estratégia comercial, processos, automações e inteligência artificial aplicada a negócios.</p>
              <p>Atuação prática na estruturação de operações empresariais, implementação de tecnologia e desenvolvimento de soluções para aumentar vendas, produtividade, margem e recorrência.</p>
            </div>
          </div>
        </div>
      </Secao>

      {/* 10 — Conversão final */}
      <Secao>
        <div className={`${cartaoDestaque} mx-auto max-w-3xl px-6 py-12 text-center sm:px-10`}>
          <Titulo>Sua equipe está preparada para trabalhar <Laranja>na era da inteligência artificial?</Laranja></Titulo>
          <p className="mt-5 text-lg text-[#D6D3D1]">Desenvolva as competências dos seus colaboradores e transforme a inteligência artificial em uma vantagem competitiva para sua empresa.</p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <Botao texto="SOLICITAR PROPOSTA DE TREINAMENTO" href={WHATSAPP} grande className="w-full sm:w-auto" />
            <p className="text-sm text-[#A8A29E]">Treinamento personalizado para sua operação.</p>
          </div>
        </div>
      </Secao>

      <Rodape />
    </div>
  );
}
