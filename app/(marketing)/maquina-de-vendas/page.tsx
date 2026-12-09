import type { Metadata } from "next";
import {
  BarChart3, Bot, Briefcase, Building2, Car, ChartLine, Check, ClipboardList, Factory, Filter, Handshake, Megaphone, Package,
  Repeat, RotateCcw, Search, ShoppingBag, Sofa, Sparkles, Stethoscope, Store, Target, Truck, UserCheck, Users, Workflow, Wrench, X,
} from "lucide-react";
import { fontesVendaEscondida } from "@/app/fontes-venda-escondida";
import {
  Botao, Etiqueta, FotoTopo, FundoTopo, Laranja, Rodape, Secao, Selo, Titulo, cartao, cartaoDestaque, iconeCaixa, linkWhatsapp,
  tituloFonte,
} from "../_marca-taian/ui";
import { Simulador } from "./Simulador";

// Landing "Máquina de Vendas" (/maquina-de-vendas): estruturação comercial. Mesmo visual das landings
// IA para Empresários / IA para Equipes. Textos enviados pelo Taian. Botões levam ao WhatsApp.

const WHATSAPP = linkWhatsapp("Olá, Taian! Vi a página da Máquina de Vendas e quero solicitar um diagnóstico comercial da minha empresa.");

export const metadata: Metadata = {
  title: "Máquina de Vendas · Estruturação comercial · Taian Marques",
  description: "Construa uma operação comercial previsível e escalável, integrando marketing, processos de vendas, tecnologia e inteligência artificial.",
  openGraph: {
    title: "Máquina de Vendas · Estruturação comercial",
    description: "Sua empresa está vendendo ou dependendo da sorte?",
    images: [{ url: "/maquina-de-vendas/foto.webp", width: 760, height: 1000, alt: "Taian Marques" }],
  },
};

export const viewport = { themeColor: "#0C0907", colorScheme: "dark" as const };

const DORES = [
  "Você investe em tráfego pago, mas não sabe exatamente quanto ele retorna.",
  "Seus vendedores dependem da própria iniciativa para vender.",
  "Clientes chamam no WhatsApp e ficam sem resposta.",
  "Orçamentos são enviados e esquecidos.",
  "O faturamento oscila todos os meses.",
  "Sua empresa depende de indicações e promoções para vender.",
  "Você precisa cobrar constantemente sua equipe comercial.",
  "Sua base de clientes não é trabalhada para gerar novas vendas.",
];

const JORNADA = [
  { Icone: Megaphone, titulo: "Aquisição", texto: "Geração de demanda e atração de potenciais clientes." },
  { Icone: Filter, titulo: "Qualificação", texto: "Identificação e priorização das melhores oportunidades." },
  { Icone: Handshake, titulo: "Conversão", texto: "Processos comerciais, negociação e fechamento." },
  { Icone: RotateCcw, titulo: "Recuperação", texto: "Follow-up e recuperação de vendas esquecidas." },
  { Icone: Repeat, titulo: "Recorrência", texto: "Pós-venda, reativação e novas compras." },
];

const PILARES = [
  { Icone: Target, titulo: "Aquisição de clientes", texto: "Estratégias de marketing, tráfego pago e prospecção para gerar novas oportunidades." },
  { Icone: ClipboardList, titulo: "Processos comerciais", texto: "Estruturação do funil, scripts, cadências, qualificação e metodologia de vendas." },
  { Icone: Users, titulo: "Gestão de equipes", texto: "Treinamento, metas, indicadores, acompanhamento e desenvolvimento dos vendedores." },
  { Icone: Bot, titulo: "Inteligência artificial", texto: "Agentes especializados em atendimento, qualificação, follow-up e análise comercial." },
  { Icone: Workflow, titulo: "CRM e automações", texto: "Centralização dos atendimentos, gestão de oportunidades e automação das rotinas comerciais." },
  { Icone: BarChart3, titulo: "Inteligência comercial", texto: "Análise de indicadores, custos de aquisição, conversão, margem e retorno sobre investimento." },
];

const AGENTES = [
  { Icone: UserCheck, titulo: "Agente SDR", texto: "Atende e qualifica novas oportunidades." },
  { Icone: Repeat, titulo: "Agente de follow-up", texto: "Auxilia no acompanhamento de clientes em negociação." },
  { Icone: ChartLine, titulo: "Agente gestor comercial", texto: "Analisa indicadores e identifica gargalos no funil." },
  { Icone: Search, titulo: "Agente de recuperação", texto: "Identifica oportunidades esquecidas na base de clientes." },
  { Icone: Megaphone, titulo: "Agente de marketing", texto: "Auxilia na análise de campanhas e aquisição de clientes." },
  { Icone: Sparkles, titulo: "Skills comerciais", texto: "Incorpora métodos, scripts e padrões comerciais às rotinas de IA." },
];

const ENTREGAVEIS: [string, string][] = [
  ["Estratégia", "Diagnóstico comercial e plano de crescimento"],
  ["Marketing", "Estrutura de aquisição de clientes"],
  ["Comercial", "Funil de vendas e processos comerciais"],
  ["Atendimento", "Scripts, qualificação e cadências"],
  ["Tecnologia", "Implantação do CRM FluxVenda"],
  ["Inteligência artificial", "Agentes, Skills, integrações e automações"],
  ["Equipe", "Treinamentos e gestão de desempenho"],
  ["Indicadores", "Dashboard e acompanhamento comercial"],
  ["Recorrência", "Estratégias de recuperação e recompra"],
];

const ETAPAS = [
  { titulo: "Diagnóstico comercial", texto: "Identificamos gargalos, desperdícios, oportunidades e o nível de maturidade da operação." },
  { titulo: "Planejamento estratégico", texto: "Definimos metas, indicadores, público ideal e estratégias de crescimento." },
  { titulo: "Estruturação", texto: "Organizamos processos, funil, equipe, CRM e canais de aquisição." },
  { titulo: "Implementação", texto: "Colocamos a tecnologia, os agentes de IA e os processos comerciais em funcionamento." },
  { titulo: "Acompanhamento e otimização", texto: "Monitoramos os indicadores, corrigimos gargalos e buscamos novas oportunidades de crescimento." },
];

const SEGMENTOS = [
  { Icone: Car, nome: "Lojas de veículos" },
  { Icone: Sofa, nome: "Móveis planejados" },
  { Icone: Building2, nome: "Imobiliárias" },
  { Icone: Factory, nome: "Indústrias" },
  { Icone: Stethoscope, nome: "Clínicas" },
  { Icone: ShoppingBag, nome: "Varejo" },
  { Icone: Truck, nome: "Distribuidoras" },
  { Icone: Wrench, nome: "Prestadores de serviços" },
  { Icone: Briefcase, nome: "Empresas B2B" },
];

const CASES = [
  { empresa: "SF Madeiras", area: "Estruturação comercial e Inside Sales", resultado: "55 pedidos em 14 dias", texto: "Estruturação de processos de atendimento, qualificação, CRM e aquisição de oportunidades.", Icone: Package },
  { empresa: "Monask Design", area: "Marketing e aquisição comercial", resultado: "R$ 16 mil em vendas", texto: "Com investimento informado de R$ 299 em anúncios.", Icone: Store },
  { empresa: "Série A Veículos", area: "Estruturação de vendas", resultado: "", texto: "Desenvolvimento de processos comerciais, campanhas, treinamento de vendedores e atendimento com inteligência artificial.", Icone: Car },
];

export default function MaquinaDeVendasPage() {
  return (
    <div className={`${fontesVendaEscondida} min-h-dvh overflow-x-clip bg-[#0C0907] font-[family-name:var(--ve-texto)] text-[#FAFAF9] antialiased [color-scheme:dark]`}>
      {/* 01 — Primeira dobra */}
      <header className="relative overflow-hidden">
        <FundoTopo />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 md:pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-6">
          <div className="text-center lg:text-left">
            <Selo>Máquina de Vendas | Estruturação comercial</Selo>
            <h1 className={`${tituloFonte} mt-5 text-balance text-[2.2rem] leading-[1.07] sm:text-5xl lg:text-[3.4rem]`}>
              Sua empresa está vendendo ou <Laranja>dependendo da sorte?</Laranja>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#D6D3D1] sm:text-lg lg:mx-0">
              Construa uma operação comercial previsível e escalável, integrando marketing, processos de vendas, tecnologia e inteligência artificial.
            </p>
            <ul className="mx-auto mt-6 grid max-w-xl gap-2 text-left sm:grid-cols-2 lg:mx-0">
              {["Mais oportunidades comerciais", "Maior conversão em vendas", "Menos desperdício de dinheiro", "Mais previsibilidade e recorrência"].map(t => (
                <li key={t} className="flex items-center gap-2.5 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-3.5 py-2.5 text-[15px] font-medium text-[#FAFAF9]">
                  <Check size={16} strokeWidth={3} aria-hidden className="flex-shrink-0 text-[#FB923C]" />{t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <Botao texto="QUERO CONSTRUIR MINHA MÁQUINA DE VENDAS" href={WHATSAPP} grande className="w-full sm:w-auto" />
              <p className="text-sm text-[#A8A29E]">Solicite um diagnóstico comercial da sua empresa.</p>
            </div>
          </div>
          <FotoTopo src="/maquina-de-vendas/foto.webp" alt="Taian Marques" width={760} height={1000} />
        </div>
      </header>

      {/* 02 — Identificação com a dor */}
      <Secao>
        <div className="mx-auto max-w-3xl">
          <Titulo>Sua empresa pode estar <Laranja>perdendo dinheiro todos os dias</Laranja> sem perceber.</Titulo>
          <p className="mt-6 text-lg leading-relaxed text-[#D6D3D1]">
            Você investe em marketing, paga uma equipe comercial, recebe oportunidades de vendas, mas não consegue transformar tudo isso em crescimento previsível.
          </p>
        </div>
        <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
          {DORES.map(d => (
            <li key={d} className={`${cartao} flex items-start gap-3 p-4`}>
              <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#DC2626]/15 text-[#F87171]">
                <X size={14} strokeWidth={3} aria-hidden />
              </span>
              <span className="text-[15px] leading-relaxed text-[#D6D3D1]">{d}</span>
            </li>
          ))}
        </ul>
        <p className={`${tituloFonte} mx-auto mt-10 max-w-3xl border-l-2 border-[#F97316] pl-4 text-xl leading-snug text-[#FAFAF9] sm:text-2xl`}>
          O problema pode não ser a falta de clientes, mas a ausência de uma estrutura capaz de transformar oportunidades em receita.
        </p>
      </Secao>

      {/* 03 — Apresentação da solução */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Não implementamos apenas marketing. <Laranja>Construímos sua Máquina de Vendas.</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Uma estrutura comercial que integra todas as etapas da jornada do cliente, desde a primeira interação até a recompra.</p>
        </div>
        <ol className="relative mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <span aria-hidden className="pointer-events-none absolute left-[10%] right-[10%] top-[2.1rem] hidden h-px bg-[linear-gradient(90deg,transparent,rgba(249,115,22,.6),transparent)] lg:block" />
          {JORNADA.map(({ Icone, titulo, texto }, i) => (
            <li key={titulo} className={`${cartao} relative p-5 text-center ${i === JORNADA.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <span className={`${iconeCaixa} mx-auto bg-[#1C100A]`}><Icone size={20} aria-hidden /></span>
              <h3 className="mt-4 text-lg font-bold text-[#FAFAF9]">{titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{texto}</p>
            </li>
          ))}
        </ol>
        <div className={`${cartaoDestaque} mx-auto mt-6 max-w-3xl px-6 py-6 text-center`}>
          <p className={`${tituloFonte} text-lg text-[#FAFAF9] sm:text-2xl`}>
            CRM <span className="text-[#FB923C]">+</span> Processos <span className="text-[#FB923C]">+</span> Dados <span className="text-[#FB923C]">+</span> Inteligência Artificial
          </p>
          <p className="mt-2 text-[15px] text-[#D6D3D1]">Tecnologia integrada a toda a operação comercial.</p>
        </div>
      </Secao>

      {/* 04 — Os seis pilares */}
      <Secao>
        <Titulo className="mx-auto max-w-3xl text-center">Os seis pilares da <Laranja>Máquina de Vendas</Laranja></Titulo>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILARES.map(({ Icone, titulo, texto }, i) => (
            <li key={titulo} className={`${cartao} p-5`}>
              <div className="flex items-center justify-between">
                <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
                <span className={`${tituloFonte} text-2xl text-[#FFFFFF]/10`}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#FAFAF9]">{titulo}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#A8A29E]">{texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      {/* 05 — Simulador */}
      <Secao id="simulador">
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Quanto dinheiro sua empresa está <Laranja>deixando na mesa?</Laranja></Titulo>
          <p className={`${tituloFonte} mt-6 text-xl text-[#FAFAF9]`}>Simulador de potencial comercial</p>
          <p className="mt-2 text-lg leading-relaxed text-[#D6D3D1]">Descubra quanto sua empresa poderia faturar melhorando sua taxa de conversão, sem aumentar a quantidade de leads.</p>
        </div>
        <div className="mt-10">
          <Simulador />
        </div>
        <p className={`${tituloFonte} mx-auto mt-10 max-w-3xl border-l-2 border-[#F97316] pl-4 text-xl leading-snug text-[#FAFAF9] sm:text-2xl`}>
          Sua empresa não precisa necessariamente de mais leads. Pode precisar aproveitar melhor as oportunidades que já recebe.
        </p>
      </Secao>

      {/* 06 — IA na operação comercial */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Inteligência artificial trabalhando na sua operação comercial</Etiqueta>
          <Titulo className="mt-4">Sua equipe vende. <Laranja>A inteligência artificial ajuda a garantir que nenhuma oportunidade seja esquecida.</Laranja></Titulo>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AGENTES.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className={`${cartaoDestaque} p-6`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <h3 className={`${tituloFonte} mt-4 text-xl text-[#FAFAF9]`}>{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#D6D3D1]">{texto}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-[15px] text-[#A8A29E]">Os agentes e as automações são definidos conforme as necessidades, os sistemas e os processos de cada empresa.</p>
      </Secao>

      {/* 07 — O que implementamos */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>O que implementamos na sua empresa</Etiqueta>
          <Titulo className="mt-4">Da estratégia <Laranja>à execução.</Laranja></Titulo>
        </div>
        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-[#FFFFFF]/[.08]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F97316]/[.1] text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">
                <th scope="col" className="px-4 py-3 sm:px-5">Área</th>
                <th scope="col" className="px-4 py-3 sm:px-5">Entregáveis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FFFFFF]/[.08]">
              {ENTREGAVEIS.map(([area, entrega]) => (
                <tr key={area} className="align-top">
                  <th scope="row" className="w-[38%] px-4 py-4 text-[15px] font-bold text-[#FAFAF9] sm:w-[34%] sm:px-5">{area}</th>
                  <td className="px-4 py-4 text-[15px] leading-relaxed text-[#D6D3D1] sm:px-5">{entrega}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Secao>

      {/* 08 — Como funciona */}
      <Secao>
        <Titulo className="text-center">Como funciona a <Laranja>implementação</Laranja></Titulo>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {ETAPAS.map((e, i) => (
            <li key={e.titulo} className={`${cartao} p-5 ${i === ETAPAS.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <span className={`${tituloFonte} text-3xl text-[#FB923C]`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold text-[#FAFAF9]">{e.titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{e.texto}</p>
            </li>
          ))}
        </ol>
      </Secao>

      {/* 09 — Para quais empresas */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Para quais empresas?</Etiqueta>
          <Titulo className="mt-4">Para empresas que querem <Laranja>crescer de forma estruturada.</Laranja></Titulo>
        </div>
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
          {SEGMENTOS.map(({ Icone, nome }) => (
            <li key={nome} className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-4 py-2.5 text-[15px] font-medium text-[#FAFAF9]">
              <Icone size={17} aria-hidden className="text-[#FB923C]" />{nome}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-2xl text-center text-[17px] leading-relaxed text-[#D6D3D1]">Especialmente empresas que já possuem uma operação comercial ativa, investem na aquisição de clientes e desejam profissionalizar suas vendas.</p>
      </Secao>

      {/* 10 — Cases */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Cases e resultados</Etiqueta>
          <Titulo className="mt-4">Estratégias construídas na prática, <Laranja>dentro de empresas reais.</Laranja></Titulo>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {CASES.map(({ empresa, area, resultado, texto, Icone }) => (
            <li key={empresa} className={`${cartao} flex flex-col p-6`}>
              <div className="flex items-center gap-3">
                <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-[#FAFAF9]">{empresa}</h3>
                  <p className="text-sm text-[#A8A29E]">{area}</p>
                </div>
              </div>
              {resultado && <p className={`${tituloFonte} mt-5 text-3xl text-[#FB923C]`}>{resultado}</p>}
              <p className="mt-3 text-[15px] leading-relaxed text-[#D6D3D1]">{texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      {/* 11 — Sobre o especialista */}
      <Secao>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] md:gap-14">
          <div className="relative mx-auto w-full max-w-[280px]">
            <div aria-hidden className="absolute inset-4 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,.3),transparent)] blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/maquina-de-vendas/especialista.webp" alt="Taian Marques" width={640} height={780} loading="lazy" decoding="async" className="relative aspect-[640/780] w-full rounded-3xl object-cover ring-1 ring-[#F97316]/40" />
          </div>
          <div>
            <Etiqueta>Sobre o especialista</Etiqueta>
            <p className={`${tituloFonte} mt-4 text-3xl text-[#FAFAF9]`}>Taian Marques</p>
            <p className="mt-1 text-lg font-medium text-[#FB923C]">Fundador do FluxVenda</p>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-[#D6D3D1]">
              <p>Minha atuação é voltada à construção de operações comerciais mais eficientes, integrando marketing, vendas, processos, tecnologia e inteligência artificial.</p>
              <p>Acredito que vender mais não deve depender exclusivamente de aumentar o investimento em anúncios, contratar mais vendedores ou realizar novas promoções.</p>
              <p>Uma empresa precisa de processos, inteligência comercial e tecnologia trabalhando na mesma direção.</p>
            </div>
          </div>
        </div>
      </Secao>

      {/* 12 — Chamada final */}
      <Secao>
        <div className={`${cartaoDestaque} mx-auto max-w-3xl px-6 py-12 text-center sm:px-10`}>
          <Etiqueta>Dê o próximo passo</Etiqueta>
          <Titulo className="mt-4">Pare de depender da sorte para <Laranja>bater suas metas de vendas.</Laranja></Titulo>
          <p className="mt-5 text-lg text-[#D6D3D1]">Descubra onde sua empresa está perdendo oportunidades e o que precisa ser implementado para construir uma operação comercial mais previsível e lucrativa.</p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <Botao texto="SOLICITAR DIAGNÓSTICO COMERCIAL GRATUITO" href={WHATSAPP} grande className="w-full sm:w-auto" />
            <p className="text-sm text-[#A8A29E]">Uma análise estratégica da realidade comercial da sua empresa.</p>
          </div>
        </div>
      </Secao>

      <Rodape />
    </div>
  );
}
