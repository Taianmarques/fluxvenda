import type { Metadata, } from "next";
import type { ReactNode } from "react";
import {
  ArrowRight, BarChart3, Bot, Briefcase, Building2, CalendarCheck, Car, ChartLine, Check, ChevronDown, ClipboardList, Compass,
  Cpu, Factory, Filter, Gauge, GraduationCap, Handshake, Megaphone, MessagesSquare, Plug, Repeat, RotateCcw, Rocket,
  Search, Settings2, ShoppingBag, Sofa, Sparkles, Stethoscope, Target, ThumbsUp, Truck, UserCheck, Users, Workflow, Wrench, X,
} from "lucide-react";
import { fontesVendaEscondida } from "@/app/fontes-venda-escondida";
import {
  Botao, Etiqueta, FotoTopo, FundoTopo, Laranja, Rodape, Secao, Selo, Titulo, cartao, cartaoDestaque, iconeCaixa, linkWhatsapp,
  tituloFonte,
} from "../_marca-taian/ui";
import { Simulador } from "./Simulador";

// Landing "Máquina de Vendas" (/maquina-de-vendas): gestão e estruturação comercial. Mesmo visual
// das landings IA para Empresários e Gestores / IA para Equipes / Implantação de IA. Textos enviados
// pelo Taian. Botões levam ao WhatsApp com mensagem pronta.

const WHATSAPP = linkWhatsapp("Olá, Taian! Vi a página da Máquina de Vendas e quero agendar um diagnóstico comercial da minha empresa.");
const CTA = "AGENDAR DIAGNÓSTICO COMERCIAL";

export const metadata: Metadata = {
  title: "Máquina de Vendas · Gestão e estruturação comercial · Taian Marques",
  description: "Da aquisição de clientes à recorrência, estruturamos e implementamos estratégias, processos, gestão comercial, CRM, automações e inteligência artificial para acelerar o crescimento da sua empresa.",
  openGraph: {
    title: "Máquina de Vendas · Gestão e estruturação comercial",
    description: "Entramos na sua operação comercial para construir uma máquina de vendas previsível e escalável.",
    images: [{ url: "/maquina-de-vendas/foto.webp", width: 760, height: 1000, alt: "Taian Marques" }],
  },
};

export const viewport = { themeColor: "#0C0907", colorScheme: "dark" as const };

const DORES = [
  "Seu faturamento oscila todos os meses.",
  "Você investe em tráfego pago, mas não sabe exatamente quanto retorna.",
  "Seus vendedores atendem, mas não sabem conduzir uma venda.",
  "Clientes chegam pelo WhatsApp e são esquecidos.",
  "Sua empresa depende de descontos e promoções para vender.",
  "Você precisa cobrar constantemente sua equipe comercial.",
  "Não existe um processo comercial bem definido.",
  "Sua base de clientes não é trabalhada para gerar novas vendas.",
  "Você fatura mais, mas não consegue melhorar sua margem.",
  "A operação comercial depende excessivamente de você.",
];

const DIFERENCIAL = [
  { Icone: Compass, titulo: "Planejamos", texto: "Definimos estratégias, metas e prioridades comerciais." },
  { Icone: Settings2, titulo: "Implementamos", texto: "Colocamos processos, tecnologia e estratégias em funcionamento." },
  { Icone: GraduationCap, titulo: "Desenvolvemos", texto: "Capacitamos vendedores, gestores e equipes comerciais." },
  { Icone: Gauge, titulo: "Acompanhamos", texto: "Monitoramos indicadores, identificamos gargalos e corrigimos rotas." },
];

const MOTORES = [
  { Icone: Target, titulo: "Aquisição", texto: "Construímos estratégias para atrair novos clientes qualificados, reduzir desperdícios em marketing e gerar demanda comercial." },
  { Icone: Handshake, titulo: "Conversão", texto: "Estruturamos processos de atendimento, qualificação, negociação, follow-up e fechamento para aproveitar melhor cada oportunidade." },
  { Icone: Repeat, titulo: "Recorrência", texto: "Desenvolvemos estratégias de pós-venda, reativação e recompra para aumentar o valor da sua base de clientes." },
];

const ATUACAO = [
  { Icone: Target, titulo: "Aquisição de clientes", itens: ["Definição do perfil de cliente ideal", "Planejamento de marketing e campanhas", "Gestão estratégica de tráfego pago", "Estratégias de prospecção ativa", "Análise do custo de aquisição"] },
  { Icone: ClipboardList, titulo: "Estruturação de processos comerciais", itens: ["Mapeamento da jornada do cliente", "Estruturação do funil de vendas", "Scripts e playbook comercial", "Cadências de atendimento e follow-up", "Definição de responsabilidades comerciais"] },
  { Icone: Users, titulo: "Gestão e desenvolvimento de equipes", itens: ["Definição de metas comerciais", "Treinamento de vendedores", "Acompanhamento de desempenho individual", "Desenvolvimento de SDRs e gestores", "Reuniões de acompanhamento comercial"] },
  { Icone: Workflow, titulo: "CRM e tecnologia", itens: ["Implantação do FluxVenda", "Centralização dos atendimentos", "Gestão das oportunidades comerciais", "Automação de rotinas de vendas", "Dashboards de acompanhamento"] },
  { Icone: Bot, titulo: "Inteligência artificial aplicada às vendas", itens: ["Agentes SDR para atendimento e qualificação", "Agentes de follow-up", "Skills comerciais personalizadas", "MCPs e integrações com sistemas compatíveis", "Agentes de análise e inteligência comercial"] },
  { Icone: BarChart3, titulo: "Gestão de indicadores e lucratividade", itens: ["Análise das taxas de conversão", "Acompanhamento de metas e faturamento", "Análise de ticket médio e margem", "Identificação de gargalos comerciais", "Análise de CAC e retorno sobre investimento"] },
  { Icone: RotateCcw, titulo: "Recuperação e recorrência", itens: ["Recuperação de orçamentos esquecidos", "Reativação de clientes inativos", "Estratégias de recompra", "Pós-venda estruturado", "Aumento do valor da base de clientes"] },
];

const NOVENTA_DIAS = [
  { periodo: "1–30 dias", titulo: "Diagnóstico e estruturação", itens: ["Mapeamento da operação comercial", "Identificação de gargalos e desperdícios", "Análise dos indicadores atuais", "Definição de metas e prioridades", "Organização do funil de vendas", "Identificação de oportunidades de recuperação"] },
  { periodo: "31–60 dias", titulo: "Implementação e aceleração", itens: ["Implementação de estratégias de aquisição", "Estruturação dos processos comerciais", "Treinamento da equipe de vendas", "Implantação de CRM e automações", "Ativação de agentes de IA priorizados", "Início das rotinas de gestão comercial"] },
  { periodo: "61–90 dias", titulo: "Otimização e crescimento", itens: ["Análise dos indicadores comerciais", "Otimização das taxas de conversão", "Correção dos gargalos identificados", "Desenvolvimento da recorrência", "Ajustes nas estratégias de aquisição", "Planejamento do próximo ciclo de crescimento"] },
];

const AGENTES = [
  { Icone: UserCheck, titulo: "Agente SDR", texto: "Atende, qualifica e direciona novas oportunidades comerciais." },
  { Icone: Repeat, titulo: "Agente de follow-up", texto: "Acompanha oportunidades e auxilia na recuperação de negociações." },
  { Icone: ChartLine, titulo: "Agente gestor comercial", texto: "Analisa indicadores, vendedores e gargalos do funil." },
  { Icone: Megaphone, titulo: "Agente de marketing", texto: "Analisa campanhas e identifica oportunidades de otimização." },
  { Icone: Sparkles, titulo: "Skills comerciais", texto: "Incorporam scripts, procedimentos e métodos de vendas ao conhecimento da IA." },
  { Icone: Plug, titulo: "MCPs e integrações", texto: "Conectam a IA aos dados e ferramentas compatíveis da empresa." },
];

const ACOMPANHAMENTO = [
  { Icone: CalendarCheck, titulo: "Reuniões estratégicas", texto: "Alinhamento de prioridades, estratégias e planos de ação." },
  { Icone: Gauge, titulo: "Gestão de indicadores", texto: "Acompanhamento de metas, conversão e desempenho comercial." },
  { Icone: GraduationCap, titulo: "Desenvolvimento da equipe", texto: "Treinamentos e direcionamentos para melhorar a execução comercial." },
  { Icone: Search, titulo: "Identificação de gargalos", texto: "Análise contínua das oportunidades de melhoria." },
  { Icone: Settings2, titulo: "Otimização de processos", texto: "Ajustes nas estratégias, rotinas e ferramentas implementadas." },
  { Icone: Rocket, titulo: "Gestão de resultados", texto: "Acompanhamento da evolução da operação em relação às metas definidas." },
];

const NOVA_REALIDADE: [string, string][] = [
  ["Vendas dependendo da sorte", "Vendas orientadas por processos"],
  ["Marketing desconectado do comercial", "Marketing e vendas integrados"],
  ["Vendedores tirando pedidos", "Vendedores consultivos"],
  ["Clientes esquecidos no WhatsApp", "Oportunidades acompanhadas no CRM"],
  ["Decisões baseadas em percepção", "Decisões apoiadas por indicadores"],
  ["Dependência de promoções", "Estratégias contínuas de aquisição"],
  ["Processos manuais", "Automações e agentes de IA"],
  ["Foco exclusivo em faturamento", "Foco em vendas, margem e recorrência"],
  ["Empresário sobrecarregado", "Operação mais estruturada e autônoma"],
  ["Crescimento desorganizado", "Crescimento planejado"],
];

const SEGMENTOS = [
  { Icone: Car, nome: "Lojas de veículos" },
  { Icone: Sofa, nome: "Móveis planejados" },
  { Icone: Building2, nome: "Imobiliárias" },
  { Icone: Factory, nome: "Indústrias" },
  { Icone: Truck, nome: "Distribuidoras" },
  { Icone: ShoppingBag, nome: "Varejo" },
  { Icone: Stethoscope, nome: "Clínicas" },
  { Icone: Wrench, nome: "Prestadores de serviços" },
  { Icone: Briefcase, nome: "Empresas B2B" },
];

const ANALISE = [
  "Aquisição e geração de demanda",
  "Processos de atendimento e vendas",
  "Desempenho da equipe comercial",
  "Taxas de conversão",
  "Oportunidades perdidas",
  "Potencial de aplicação de inteligência artificial",
  "Recorrência e recuperação de clientes",
  "Prioridades para os próximos 90 dias",
];

const FAQ: [string, string][] = [
  ["Vocês são uma agência de marketing?", "Não. Nossa atuação vai além da geração de demanda. Entramos na operação comercial para integrar estratégias de aquisição, processos de vendas, desenvolvimento de equipes, gestão comercial e tecnologia."],
  ["É apenas uma consultoria?", "Não. Participamos da implementação das estratégias e processos definidos, trabalhando diretamente com sua equipe dentro do escopo contratado."],
  ["Preciso trocar minha equipe comercial?", "Não necessariamente. Nosso objetivo é desenvolver a estrutura existente, identificar necessidades e aumentar a capacidade comercial da empresa."],
  ["Vocês trabalham com tráfego pago?", "Sim. O tráfego pago pode fazer parte da estratégia de aquisição de clientes, integrado aos processos comerciais e ao acompanhamento de resultados."],
  ["Preciso contratar um CRM?", "Avaliamos a estrutura tecnológica existente e identificamos a melhor solução para a operação, incluindo a possibilidade de implantação do FluxVenda."],
  ["Vocês implementam inteligência artificial?", "Sim. Desenvolvemos agentes, Skills, integrações e automações comerciais conforme as necessidades e possibilidades da operação."],
  ["Quanto tempo dura o projeto?", "Trabalhamos inicialmente com um plano de ação de 90 dias. A duração do projeto e do acompanhamento comercial é definida na proposta."],
  ["Vocês atuam presencialmente ou online?", "A atuação pode ser presencial, remota ou híbrida, conforme a localização e as necessidades da empresa."],
  ["Qual é o investimento?", "O investimento é definido após o diagnóstico comercial, considerando a estrutura da empresa, os objetivos e o escopo de atuação."],
];

function Destaque({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`${tituloFonte} mx-auto max-w-3xl border-l-2 border-[#F97316] pl-4 text-xl leading-snug text-[#FAFAF9] sm:text-2xl ${className}`}>{children}</p>;
}

function ListaCheck({ itens, className = "" }: { itens: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {itens.map(i => (
        <li key={i} className="flex items-start gap-2 text-[15px] leading-snug text-[#D6D3D1]">
          <Check size={15} strokeWidth={3} aria-hidden className="mt-0.5 flex-shrink-0 text-[#FB923C]" />{i}
        </li>
      ))}
    </ul>
  );
}

// Etapa do fluxo da seção "Como funciona uma Máquina de Vendas"
function Etapa({ Icone, titulo, texto, destaque = false }: { Icone: typeof Target; titulo: string; texto: string; destaque?: boolean }) {
  return (
    <div className={`${destaque ? cartaoDestaque : cartao} flex items-center gap-4 p-4 sm:p-5`}>
      <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
      <div className="min-w-0">
        <p className="text-[16px] font-bold leading-snug text-[#FAFAF9]">{titulo}</p>
        <p className="mt-0.5 text-[14px] leading-snug text-[#A8A29E]">{texto}</p>
      </div>
    </div>
  );
}

function Seta() {
  return <div className="flex justify-center py-1.5 text-[#FB923C]"><ChevronDown size={22} aria-hidden /></div>;
}

export default function MaquinaDeVendasPage() {
  return (
    <div className={`${fontesVendaEscondida} min-h-dvh overflow-x-clip bg-[#0C0907] font-[family-name:var(--ve-texto)] text-[#FAFAF9] antialiased [color-scheme:dark]`}>
      {/* 01 — Primeira dobra */}
      <header className="relative overflow-hidden">
        <FundoTopo />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 md:pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-6">
          <div className="text-center lg:text-left">
            <Selo>Máquina de Vendas | Gestão e estruturação comercial</Selo>
            <h1 className={`${tituloFonte} mt-5 text-balance text-[2rem] leading-[1.08] sm:text-[2.75rem] lg:text-[3rem]`}>
              Entramos na sua operação comercial para construir uma <Laranja>máquina de vendas previsível e escalável.</Laranja>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#D6D3D1] sm:text-lg lg:mx-0">
              Da aquisição de clientes à recorrência, estruturamos e implementamos estratégias, processos, gestão comercial, CRM, automações e inteligência artificial para acelerar o crescimento da sua empresa.
            </p>
            <ul className="mx-auto mt-6 grid max-w-xl gap-2 text-left sm:grid-cols-2 lg:mx-0">
              {["Mais vendas, margem e recorrência", "Gestão comercial orientada por indicadores", "Equipe comercial mais preparada", "Marketing, vendas e IA trabalhando juntos", "Atuação direta na sua operação"].map((t, i, a) => (
                <li key={t} className={`flex items-center gap-2.5 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-3.5 py-2.5 text-[15px] font-medium leading-snug text-[#FAFAF9] ${i === a.length - 1 ? "sm:col-span-2" : ""}`}>
                  <Check size={16} strokeWidth={3} aria-hidden className="flex-shrink-0 text-[#FB923C]" />{t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <Botao texto={CTA} href={WHATSAPP} grande className="w-full sm:w-auto" />
              <p className="text-sm text-[#A8A29E]">Receba uma análise da sua operação e um plano de ação para os próximos 90 dias.</p>
            </div>
          </div>
          <FotoTopo src="/maquina-de-vendas/foto.webp" alt="Taian Marques" width={760} height={1000} />
        </div>
      </header>

      {/* 02 — Dor */}
      <Secao>
        <div className="mx-auto max-w-3xl">
          <Titulo>Sua empresa está vendendo ou <Laranja>dependendo da sorte?</Laranja></Titulo>
          <p className="mt-6 text-lg leading-relaxed text-[#D6D3D1]">
            Você investe em marketing, mantém uma equipe de vendas, possui produtos competitivos, mas ainda não consegue transformar tudo isso em crescimento previsível.
          </p>
          <p className="mt-6 font-semibold text-[#FAFAF9]">Talvez você esteja enfrentando alguns desses problemas:</p>
        </div>
        <ul className="mx-auto mt-5 grid max-w-4xl gap-3 sm:grid-cols-2">
          {DORES.map(d => (
            <li key={d} className={`${cartao} flex items-start gap-3 p-4`}>
              <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#DC2626]/15 text-[#F87171]">
                <X size={14} strokeWidth={3} aria-hidden />
              </span>
              <span className="text-[15px] leading-relaxed text-[#D6D3D1]">{d}</span>
            </li>
          ))}
        </ul>
        <Destaque className="mt-10">O problema pode não estar na falta de clientes, mas na ausência de uma estrutura comercial capaz de transformar oportunidades em crescimento.</Destaque>
      </Secao>

      {/* 03 — Diferencial */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Nosso diferencial</Etiqueta>
          <Titulo className="mt-4">Não ficamos do lado de fora dizendo o que você precisa fazer. <Laranja>Entramos na sua operação para fazer acontecer.</Laranja></Titulo>
          <div className="mt-5 space-y-3 text-lg leading-relaxed text-[#D6D3D1]">
            <p>Não somos apenas uma agência de marketing, uma empresa de tecnologia ou uma consultoria que entrega relatórios.</p>
            <p>Trabalhamos diretamente com você e sua equipe para construir, implementar, acompanhar e evoluir sua operação comercial.</p>
          </div>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIFERENCIAL.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className={`${cartaoDestaque} p-6`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <h3 className={`${tituloFonte} mt-4 text-xl text-[#FAFAF9]`}>{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#D6D3D1]">{texto}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-3xl text-center text-[17px] font-semibold text-[#FAFAF9]">Da estratégia à execução, trabalhamos dentro da realidade da sua empresa.</p>
      </Secao>

      {/* 04 — Três motores */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Os três motores do crescimento comercial</Etiqueta>
          <Titulo className="mt-4">Toda Máquina de Vendas precisa de <Laranja>três motores</Laranja> trabalhando na mesma direção.</Titulo>
        </div>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {MOTORES.map(({ Icone, titulo, texto }, i) => (
            <li key={titulo} className={`${cartao} relative overflow-hidden p-6`}>
              <span aria-hidden className={`${tituloFonte} pointer-events-none absolute -right-2 -top-4 text-[6rem] leading-none text-[#FFFFFF]/[.04]`}>{i + 1}</span>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <h3 className={`${tituloFonte} mt-4 text-2xl text-[#FB923C]`}>{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#D6D3D1]">{texto}</p>
            </li>
          ))}
        </ol>
        <div className={`${cartaoDestaque} mt-4 px-6 py-5 text-center`}>
          <p className={`${tituloFonte} text-lg text-[#FAFAF9] sm:text-2xl`}>
            Processos <span className="text-[#FB923C]">+</span> Pessoas <span className="text-[#FB923C]">+</span> Dados <span className="text-[#FB923C]">+</span> Tecnologia <span className="text-[#FB923C]">+</span> IA
          </p>
          <p className="mt-1.5 text-[15px] text-[#D6D3D1]">A infraestrutura que sustenta os três motores de crescimento.</p>
        </div>
      </Secao>

      {/* 05 — Atuação */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Nossa atuação dentro da sua empresa</Etiqueta>
          <Titulo className="mt-4">Uma estrutura completa de <Laranja>crescimento comercial.</Laranja></Titulo>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ATUACAO.map(({ Icone, titulo, itens }, i) => (
            <li key={titulo} className={`${cartao} p-5 ${i === ATUACAO.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <div className="flex items-center gap-3">
                <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
                <h3 className="text-[17px] font-bold leading-snug text-[#FAFAF9]">{titulo}</h3>
              </div>
              <ListaCheck itens={itens} className="mt-4" />
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-[#78716C]">O escopo de atuação é definido conforme o diagnóstico e as necessidades da empresa.</p>
      </Secao>

      {/* 06 — Como funciona */}
      <Secao>
        <Titulo className="mx-auto max-w-3xl text-center">Como funciona uma <Laranja>Máquina de Vendas</Laranja></Titulo>
        <div className="mx-auto mt-12 max-w-2xl">
          <Etapa Icone={Megaphone} titulo="Marketing + Tráfego Pago + Prospecção" texto="Geração de novas oportunidades" />
          <Seta />
          <Etapa Icone={Filter} titulo="Atendimento e qualificação" texto="SDR humano e agentes de IA" />
          <Seta />
          <Etapa Icone={Users} titulo="Equipe comercial" texto="Apresentação, negociação e fechamento" />
          <Seta />
          <div className="grid gap-3 sm:grid-cols-2">
            <Etapa Icone={ThumbsUp} titulo="Vendas realizadas" texto="Pós-venda e recompra" />
            <Etapa Icone={RotateCcw} titulo="Vendas não realizadas" texto="Follow-up e recuperação" />
          </div>
          <div className={`${cartaoDestaque} mt-4 flex items-center gap-4 p-4 sm:p-5`}>
            <span className={iconeCaixa}><Cpu size={20} aria-hidden /></span>
            <div className="min-w-0">
              <p className={`${tituloFonte} text-[17px] leading-snug text-[#FAFAF9] sm:text-lg`}>CRM + Inteligência Artificial + Gestão Comercial</p>
              <p className="mt-0.5 text-[14px] text-[#D6D3D1]">Integrados a toda a operação</p>
            </div>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-[17px] leading-relaxed text-[#D6D3D1]">
          Cada oportunidade é acompanhada, cada etapa é mensurada e cada gargalo identificado se transforma em uma oportunidade de melhoria.
        </p>
      </Secao>

      {/* 07 — Os primeiros 90 dias (seção de maior destaque) */}
      <section className="relative border-t border-[#FFFFFF]/[.06] bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(194,65,12,.22),transparent_70%)]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Selo>Os primeiros 90 dias</Selo>
            <Titulo className="mt-5">Um plano de crescimento comercial construído <Laranja>para a realidade da sua empresa.</Laranja></Titulo>
          </div>
          <ol className="relative mt-12 grid gap-4 lg:grid-cols-3">
            {NOVENTA_DIAS.map((f, i) => (
              <li key={f.titulo} className={`${cartaoDestaque} flex flex-col p-6`}>
                <div className="flex items-center justify-between gap-3">
                  <span className={`${tituloFonte} text-4xl text-[#FB923C]`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-full border border-[#F97316]/45 bg-[#0C0907]/60 px-3 py-1 text-sm font-semibold text-[#FB923C]">{f.periodo}</span>
                </div>
                <h3 className={`${tituloFonte} mt-4 text-xl text-[#FAFAF9]`}>{f.titulo}</h3>
                <ListaCheck itens={f.itens} className="mt-4" />
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-[#78716C]">Cronograma de referência. As prioridades e os prazos são personalizados conforme a maturidade e as necessidades da operação comercial.</p>
          <div className="mt-10 flex flex-col items-center gap-5 text-center">
            <p className={`${tituloFonte} max-w-2xl text-xl text-[#FAFAF9] sm:text-2xl`}>Descubra o que sua empresa precisa fazer nos próximos 90 dias para melhorar seus resultados comerciais.</p>
            <Botao texto={CTA} href={WHATSAPP} grande className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* 08 — IA na operação */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Inteligência artificial trabalhando na sua operação</Etiqueta>
          <Titulo className="mt-4">Sua equipe focada em vender. <Laranja>A tecnologia ajudando em todo o restante.</Laranja></Titulo>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AGENTES.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className={`${cartao} p-6`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <h3 className={`${tituloFonte} mt-4 text-xl text-[#FAFAF9]`}>{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#D6D3D1]">{texto}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-3xl text-center text-[15px] leading-relaxed text-[#A8A29E]">Não implementamos inteligência artificial simplesmente porque é uma tendência. Implementamos onde ela pode gerar impacto comercial mensurável, respeitando os processos, as permissões e a necessidade de supervisão humana.</p>
      </Secao>

      {/* 09 — Calculadora */}
      <Secao id="simulador">
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Quanto dinheiro sua empresa está <Laranja>deixando na mesa?</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Antes de investir mais em marketing, descubra quanto você poderia vender aproveitando melhor os clientes que já chegam.</p>
          <p className={`${tituloFonte} mt-6 text-xl text-[#FAFAF9]`}>Calculadora de potencial comercial</p>
        </div>
        <div className="mt-10"><Simulador /></div>
      </Secao>

      {/* 10 — Acompanhamento direto */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Acompanhamento direto da operação</Etiqueta>
          <Titulo className="mt-4">Não entregamos um planejamento <Laranja>e desaparecemos.</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Participamos ativamente do desenvolvimento da sua operação comercial, acompanhando os indicadores e trabalhando junto com sua equipe para melhorar continuamente os resultados.</p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACOMPANHAMENTO.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className={`${cartao} flex gap-4 p-5`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-[#FAFAF9]">{titulo}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
        <Destaque className="mt-10">Mais do que um fornecedor, atuamos como um parceiro estratégico do crescimento comercial da sua empresa.</Destaque>
      </Secao>

      {/* 11 — Nova realidade */}
      <Secao>
        <Titulo className="text-center">Uma nova <Laranja>realidade comercial</Laranja></Titulo>
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-[#FFFFFF]/[.08]">
          <div className="hidden grid-cols-2 sm:grid">
            <p className="bg-[#FFFFFF]/[.03] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#A8A29E]">Antes</p>
            <p className="bg-[#F97316]/[.1] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">Transformação esperada</p>
          </div>
          <ul className="divide-y divide-[#FFFFFF]/[.08]">
            {NOVA_REALIDADE.map(([antes, depois]) => (
              <li key={antes} className="grid sm:grid-cols-2">
                <p className="flex items-start gap-2.5 px-5 pb-1.5 pt-4 text-[15px] text-[#A8A29E] sm:py-4">
                  <X size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[#78716C]" /><span><span className="sr-only">Antes: </span>{antes}</span>
                </p>
                <p className="flex items-start gap-2.5 px-5 pb-4 pt-1.5 text-[15px] font-semibold text-[#FAFAF9] sm:bg-[#F97316]/[.05] sm:py-4">
                  <ArrowRight size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[#FB923C]" /><span><span className="sr-only">Transformação esperada: </span>{depois}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Secao>

      {/* 13 — Para quem é */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Para quem é a Máquina de Vendas?</Etiqueta>
          <Titulo className="mt-4">Para empresários que querem profissionalizar sua operação comercial e construir uma <Laranja>estrutura preparada para crescer.</Laranja></Titulo>
        </div>
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
          {SEGMENTOS.map(({ Icone, nome }) => (
            <li key={nome} className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-4 py-2.5 text-[15px] font-medium text-[#FAFAF9]">
              <Icone size={17} aria-hidden className="text-[#FB923C]" />{nome}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-2xl text-center text-[17px] leading-relaxed text-[#D6D3D1]">É especialmente indicada para empresas que já possuem uma operação comercial ativa, equipe de vendas, capacidade de investimento e desejo de acelerar seus resultados.</p>
      </Secao>

      {/* 14 — Especialista */}
      <Secao>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] md:gap-14">
          <div className="relative mx-auto w-full max-w-[280px]">
            <div aria-hidden className="absolute inset-4 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,.3),transparent)] blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/maquina-de-vendas/especialista.webp" alt="Taian Marques" width={640} height={780} loading="lazy" decoding="async" className="relative aspect-[640/780] w-full rounded-3xl object-cover ring-1 ring-[#F97316]/40" />
          </div>
          <div>
            <h2 className={`${tituloFonte} text-2xl text-[#FAFAF9] sm:text-3xl`}>Quem está à frente da sua <Laranja>Máquina de Vendas?</Laranja></h2>
            <p className={`${tituloFonte} mt-5 text-2xl text-[#FB923C]`}>Taian Marques</p>
            <p className="mt-0.5 text-[16px] font-medium text-[#D6D3D1]">Fundador do FluxVenda</p>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-[#D6D3D1]">
              <p>Especialista em estratégia comercial, processos, gestão de vendas e inteligência artificial aplicada a negócios.</p>
              <p>Minha atuação está focada em construir operações comerciais mais eficientes, lucrativas e preparadas para crescer.</p>
              <p>Ao longo da minha trajetória, desenvolvi uma abordagem que integra marketing, vendas, pessoas, processos, dados e tecnologia em uma única estrutura de crescimento.</p>
              <p>Não acredito em estratégias comerciais isoladas. Acredito em construir empresas que sabem atrair clientes, converter oportunidades, gerar recorrência e crescer com inteligência.</p>
            </div>
          </div>
        </div>
      </Secao>

      {/* 15 — Diagnóstico comercial */}
      <Secao id="diagnostico">
        <div className={`${cartaoDestaque} px-5 py-10 sm:px-10`}>
          <div className="mx-auto max-w-3xl text-center">
            <Etiqueta>Diagnóstico comercial · Seu primeiro passo</Etiqueta>
            <Titulo className="mt-4">Receba um plano de ação comercial para os <Laranja>próximos 90 dias.</Laranja></Titulo>
            <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Durante o diagnóstico, vamos analisar a realidade da sua operação comercial, identificar onde sua empresa está perdendo oportunidades e definir as prioridades para melhorar seus resultados.</p>
          </div>
          <p className="mx-auto mt-8 max-w-3xl font-semibold text-[#FAFAF9]">O que vamos analisar:</p>
          <ul className="mx-auto mt-4 grid max-w-3xl gap-3 sm:grid-cols-2">
            {ANALISE.map(a => (
              <li key={a} className="flex items-center gap-3 rounded-xl border border-[#FFFFFF]/10 bg-[#0C0907]/60 px-4 py-3 text-[15px] font-medium text-[#FAFAF9]">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#F97316]/20 text-[#FB923C]"><Check size={14} strokeWidth={3} aria-hidden /></span>{a}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <Botao texto={CTA} href={WHATSAPP} grande className="w-full sm:w-auto" />
            <p className="text-sm text-[#A8A29E]">Análise individual e personalizada para sua empresa.</p>
          </div>
        </div>
      </Secao>

      {/* 16 — FAQ */}
      <Secao>
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center justify-center gap-3">
            <MessagesSquare size={22} aria-hidden className="text-[#FB923C]" />
            <Titulo className="text-center">Perguntas frequentes</Titulo>
          </div>
          <div className="mt-10 space-y-3">
            {FAQ.map(([pergunta, resposta]) => (
              <details key={pergunta} className={`${cartao} group px-5 open:border-[#F97316]/35`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-semibold text-[#FAFAF9] [&::-webkit-details-marker]:hidden">
                  {pergunta}
                  <ChevronDown size={18} aria-hidden className="flex-shrink-0 text-[#FB923C] transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="pb-5 text-[15px] leading-relaxed text-[#D6D3D1]">{resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </Secao>

      {/* 17 — Chamada final */}
      <Secao>
        <div className={`${cartaoDestaque} mx-auto max-w-3xl px-6 py-12 text-center sm:px-10`}>
          <Etiqueta>Construa o próximo nível da sua empresa</Etiqueta>
          <Titulo className="mt-4">Sua empresa não precisa de mais ações comerciais isoladas. <Laranja>Precisa de uma Máquina de Vendas.</Laranja></Titulo>
          <p className="mt-5 text-lg text-[#D6D3D1]">Vamos entrar na realidade da sua operação, identificar os gargalos que limitam seu crescimento e construir uma estrutura comercial preparada para vender mais, melhorar margens e gerar recorrência.</p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <Botao texto={CTA} href={WHATSAPP} grande className="w-full sm:w-auto" />
            <p className="text-sm font-semibold tracking-wide text-[#A8A29E]">Estratégia. Implementação. Gestão. Crescimento.</p>
          </div>
        </div>
      </Secao>

      <Rodape />
    </div>
  );
}
