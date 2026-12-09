import type { Metadata } from "next";
import {
  ArrowRight, Bot, BrainCircuit, Briefcase, ChartLine, Check, Database, Handshake, Megaphone, Plug, ShieldCheck, Sparkles,
  UserPlus, Wallet, Workflow, Settings2, X, GitBranch,
} from "lucide-react";
import { fontesVendaEscondida } from "@/app/fontes-venda-escondida";
import {
  Botao, Etiqueta, FotoTopo, FundoTopo, Laranja, Rodape, Secao, Selo, Titulo, cartao, cartaoDestaque, iconeCaixa, linkWhatsapp,
  tituloFonte,
} from "../_marca-taian/ui";
import { Calculadora } from "./Calculadora";

// Landing "Implantação de IA para Empresas" (/implantacao-ia). Mesmo visual das landings Máquina de
// Vendas / IA para Equipes. Textos enviados pelo Taian. Botões levam ao WhatsApp com mensagem pronta.

const WHATSAPP = linkWhatsapp("Olá, Taian! Vi a página de Implantação de IA e quero solicitar um diagnóstico de IA para minha empresa.");

export const metadata: Metadata = {
  title: "Implantação de IA para Empresas · Taian Marques",
  description: "Implementamos agentes de IA, Skills, integrações e automações personalizadas para os processos e desafios da sua empresa.",
  openGraph: {
    title: "Inteligência artificial aplicada a empresas",
    description: "Reduza custos, aumente a produtividade e transforme sua operação com inteligência artificial.",
    images: [{ url: "/implantacao-ia/foto.webp", width: 760, height: 1000, alt: "Taian Marques" }],
  },
};

export const viewport = { themeColor: "#0C0907", colorScheme: "dark" as const };

const DORES = [
  "Colaboradores gastando horas em tarefas repetitivas.",
  "Informações espalhadas em diferentes sistemas e planilhas.",
  "Gestores perdendo tempo preparando e analisando relatórios.",
  "Clientes esperando por atendimento.",
  "Processos que dependem excessivamente de pessoas.",
  "Custos operacionais crescendo junto com o faturamento.",
  "Decisões tomadas sem uma análise adequada dos dados.",
  "Ferramentas de IA contratadas, mas pouco aproveitadas.",
];

const SOLUCOES = [
  { Icone: Bot, titulo: "Agentes de IA", texto: "Assistentes especializados que executam tarefas, analisam informações e auxiliam diferentes departamentos." },
  { Icone: Sparkles, titulo: "Skills empresariais", texto: "Transformamos seus métodos, procedimentos e conhecimentos em habilidades reutilizáveis pela IA." },
  { Icone: Plug, titulo: "MCPs e integrações", texto: "Conectamos a IA aos sistemas, ferramentas e fontes de dados compatíveis da sua empresa." },
  { Icone: Workflow, titulo: "Automações inteligentes", texto: "Desenvolvemos fluxos de trabalho que reduzem atividades manuais, retrabalho e desperdícios." },
  { Icone: ChartLine, titulo: "Inteligência de dados", texto: "Transformamos informações empresariais em análises, indicadores e insights para a gestão." },
  { Icone: ShieldCheck, titulo: "Governança de IA", texto: "Definimos permissões, padrões de utilização, segurança e supervisão humana." },
];

const DEPARTAMENTOS = [
  { Icone: Handshake, titulo: "Comercial", itens: ["Agentes de atendimento e qualificação", "Follow-up automatizado", "Análise de desempenho comercial", "Recuperação de oportunidades perdidas"] },
  { Icone: Wallet, titulo: "Financeiro", itens: ["Análise de fluxo de caixa", "Identificação de possíveis desperdícios", "Análise de custos e margens", "Geração de relatórios gerenciais"] },
  { Icone: Megaphone, titulo: "Marketing", itens: ["Análise de campanhas publicitárias", "Planejamento de marketing", "Produção de conteúdo", "Identificação de oportunidades de otimização"] },
  { Icone: UserPlus, titulo: "Recursos Humanos", itens: ["Assistentes de integração de colaboradores", "Apoio ao recrutamento", "Base de conhecimento interna", "Treinamentos personalizados"] },
  { Icone: Settings2, titulo: "Administrativo e operacional", itens: ["Automação de tarefas repetitivas", "Análise de documentos", "Padronização de procedimentos", "Geração de relatórios"] },
  { Icone: Briefcase, titulo: "Diretoria e gestão", itens: ["Assistentes estratégicos", "Análise de indicadores empresariais", "Identificação de gargalos", "Apoio à tomada de decisões"] },
];

const ANTES_DEPOIS: [string, string][] = [
  ["Atendimento limitado ao horário comercial", "Atendimento automatizado 24 horas, quando aplicável"],
  ["Relatórios produzidos manualmente", "Relatórios gerados com auxílio de IA"],
  ["Conhecimento concentrado em pessoas", "Conhecimento empresarial estruturado em Skills"],
  ["Sistemas e informações desconectados", "Ferramentas integradas"],
  ["Gestores sobrecarregados", "Gestores auxiliados por agentes especializados"],
  ["Processos repetitivos", "Automações inteligentes"],
  ["Decisões baseadas em percepção", "Decisões apoiadas por dados"],
  ["Crescimento dependente de estrutura", "Maior capacidade de execução"],
];

const METODO = [
  { titulo: "Questionar", texto: "Entendemos por que cada processo existe e qual problema ele resolve." },
  { titulo: "Eliminar", texto: "Removemos tarefas e etapas que não geram valor para a empresa." },
  { titulo: "Simplificar", texto: "Reduzimos a complexidade dos processos e organizamos os fluxos de trabalho." },
  { titulo: "Acelerar", texto: "Otimizamos a execução das atividades que realmente importam." },
  { titulo: "Automatizar", texto: "Implementamos inteligência artificial, agentes e automações nos processos preparados para receber tecnologia." },
];

const ECOSSISTEMA = [
  { Icone: Bot, nome: "Agentes de IA" },
  { Icone: Sparkles, nome: "Skills" },
  { Icone: Plug, nome: "MCPs" },
  { Icone: Workflow, nome: "Automações" },
  { Icone: Database, nome: "Dados" },
  { Icone: GitBranch, nome: "Processos" },
];

const ENTREGAVEIS: [string, string][] = [
  ["Diagnóstico de maturidade em IA", "Entender a realidade da empresa"],
  ["Mapeamento de processos", "Identificar gargalos e desperdícios"],
  ["Mapa de oportunidades de IA", "Priorizar aplicações com maior potencial de retorno"],
  ["Agentes personalizados", "Executar e auxiliar atividades específicas"],
  ["Skills empresariais", "Padronizar conhecimento e execução"],
  ["MCPs e integrações", "Conectar ferramentas e informações"],
  ["Automações inteligentes", "Reduzir atividades manuais"],
  ["Base de conhecimento", "Estruturar informações da empresa"],
  ["Treinamento da equipe", "Garantir a adoção das soluções"],
  ["Monitoramento e otimização", "Avaliar resultados e promover melhorias"],
];

const ETAPAS = [
  { titulo: "Diagnóstico inicial", texto: "Conhecemos sua empresa e identificamos os principais desafios." },
  { titulo: "Projeto de implantação", texto: "Definimos as soluções, prioridades, investimentos e indicadores de sucesso." },
  { titulo: "Desenvolvimento e implementação", texto: "Construímos e testamos os agentes, Skills, integrações e automações." },
  { titulo: "Treinamento e validação", texto: "Preparamos os colaboradores e validamos as soluções na operação." },
  { titulo: "Acompanhamento e evolução", texto: "Monitoramos o desempenho e identificamos novas oportunidades de aplicação." },
];

export default function ImplantacaoIaPage() {
  return (
    <div className={`${fontesVendaEscondida} min-h-dvh overflow-x-clip bg-[#0C0907] font-[family-name:var(--ve-texto)] text-[#FAFAF9] antialiased [color-scheme:dark]`}>
      {/* 01 — Primeira dobra */}
      <header className="relative overflow-hidden">
        <FundoTopo />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 md:pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-6">
          <div className="text-center lg:text-left">
            <Selo>Inteligência artificial aplicada a empresas</Selo>
            <h1 className={`${tituloFonte} mt-5 text-balance text-[2.05rem] leading-[1.07] sm:text-5xl lg:text-[3.2rem]`}>
              Reduza custos, aumente a produtividade e <Laranja>transforme sua operação</Laranja> com inteligência artificial.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#D6D3D1] sm:text-lg lg:mx-0">
              Implementamos agentes de IA, Skills, integrações e automações personalizadas para os processos e desafios da sua empresa.
            </p>
            <ul className="mx-auto mt-6 grid max-w-xl gap-2 text-left sm:grid-cols-2 lg:mx-0">
              {["Menos tarefas manuais e repetitivas", "Maior capacidade operacional", "Redução de desperdícios", "Inteligência artificial integrada ao seu negócio"].map(t => (
                <li key={t} className="flex items-center gap-2.5 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-3.5 py-2.5 text-[15px] font-medium text-[#FAFAF9]">
                  <Check size={16} strokeWidth={3} aria-hidden className="flex-shrink-0 text-[#FB923C]" />{t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <Botao texto="QUERO IMPLEMENTAR IA NA MINHA EMPRESA" href={WHATSAPP} grande className="w-full sm:w-auto" />
              <p className="text-sm text-[#A8A29E]">Solicite um diagnóstico de oportunidades de aplicação de IA.</p>
            </div>
          </div>
          <FotoTopo src="/implantacao-ia/foto.webp" alt="Taian Marques" width={760} height={1000} />
        </div>
      </header>

      {/* 02 — Dor */}
      <Secao>
        <div className="mx-auto max-w-3xl">
          <Titulo>Quanto dinheiro sua empresa perde mantendo processos que <Laranja>poderiam ser automatizados?</Laranja></Titulo>
          <p className="mt-6 text-lg leading-relaxed text-[#D6D3D1]">
            Todos os dias, sua empresa consome tempo, dinheiro e energia com atividades que poderiam ser executadas de maneira mais inteligente.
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
          O problema não é a falta de inteligência artificial. É a falta de uma estratégia para implementá-la.
        </p>
      </Secao>

      {/* 03 — Solução */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Não entregamos apenas ferramentas. <Laranja>Implementamos inteligência artificial na sua operação.</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Desenvolvemos soluções personalizadas que integram o conhecimento da sua empresa, seus processos, sistemas e informações à inteligência artificial.</p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUCOES.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className={`${cartaoDestaque} p-6`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <h3 className={`${tituloFonte} mt-4 text-xl text-[#FAFAF9]`}>{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#D6D3D1]">{texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      {/* 04 — Departamentos */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Inteligência artificial em todos os departamentos</Etiqueta>
          <Titulo className="mt-4">Imagine ter <Laranja>especialistas digitais</Laranja> trabalhando em diferentes áreas da sua empresa.</Titulo>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTAMENTOS.map(({ Icone, titulo, itens }) => (
            <li key={titulo} className={`${cartao} p-5`}>
              <div className="flex items-center gap-3">
                <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
                <h3 className="text-lg font-bold text-[#FAFAF9]">{titulo}</h3>
              </div>
              <ul className="mt-4 space-y-2">
                {itens.map(i => (
                  <li key={i} className="flex items-start gap-2 text-[15px] leading-snug text-[#D6D3D1]">
                    <Check size={15} strokeWidth={3} aria-hidden className="mt-0.5 flex-shrink-0 text-[#FB923C]" />{i}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Secao>

      {/* 05 — Antes e depois */}
      <Secao>
        <Titulo className="text-center">Sua empresa antes e depois da <Laranja>implantação de IA.</Laranja></Titulo>
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-[#FFFFFF]/[.08]">
          <div className="hidden grid-cols-2 sm:grid">
            <p className="bg-[#FFFFFF]/[.03] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#A8A29E]">Operação tradicional</p>
            <p className="bg-[#F97316]/[.1] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">Operação com IA</p>
          </div>
          <ul className="divide-y divide-[#FFFFFF]/[.08]">
            {ANTES_DEPOIS.map(([antes, depois]) => (
              <li key={antes} className="grid sm:grid-cols-2">
                <p className="flex items-start gap-2.5 px-5 pb-1.5 pt-4 text-[15px] text-[#A8A29E] sm:py-4">
                  <X size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[#78716C]" /><span><span className="sr-only">Operação tradicional: </span>{antes}</span>
                </p>
                <p className="flex items-start gap-2.5 px-5 pb-4 pt-1.5 text-[15px] font-semibold text-[#FAFAF9] sm:bg-[#F97316]/[.05] sm:py-4">
                  <ArrowRight size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[#FB923C]" /><span><span className="sr-only">Operação com IA: </span>{depois}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-[#78716C]">Os resultados dependem dos processos, das integrações disponíveis e da maturidade da operação.</p>
      </Secao>

      {/* 06 — Calculadora */}
      <Secao id="calculadora">
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Calculadora de desperdício operacional</Etiqueta>
          <Titulo className="mt-4">Quanto custa o tempo que <Laranja>sua empresa desperdiça?</Laranja></Titulo>
          <p className={`${tituloFonte} mt-6 text-xl text-[#FAFAF9]`}>Simule o potencial de eficiência da sua empresa</p>
        </div>
        <div className="mt-10"><Calculadora /></div>
        <p className={`${tituloFonte} mx-auto mt-10 max-w-3xl border-l-2 border-[#F97316] pl-4 text-xl leading-snug text-[#FAFAF9] sm:text-2xl`}>
          Antes de aumentar sua estrutura, descubra quanto potencial existe dentro da estrutura que você já possui.
        </p>
      </Secao>

      {/* 07 — Metodologia */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Método ZERO™ · Nossa metodologia de implantação</Etiqueta>
          <Titulo className="mt-4">Não automatizamos problemas. <Laranja>Construímos processos inteligentes.</Laranja></Titulo>
        </div>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {METODO.map((m, i) => (
            <li key={m.titulo} className={`${i === METODO.length - 1 ? `${cartaoDestaque} sm:col-span-2 lg:col-span-1` : cartao} p-5`}>
              <span className={`${tituloFonte} text-3xl text-[#FB923C]`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold text-[#FAFAF9]">{m.titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{m.texto}</p>
            </li>
          ))}
        </ol>
        <p className={`${tituloFonte} mx-auto mt-10 max-w-3xl border-l-2 border-[#F97316] pl-4 text-xl leading-snug text-[#FAFAF9] sm:text-2xl`}>
          Automatizar um processo inútil não resolve nada. Só faz o erro acontecer mais rápido.
        </p>
      </Secao>

      {/* 08 — Ecossistema */}
      <Secao>
        <Titulo className="mx-auto max-w-3xl text-center">Construímos o <Laranja>ecossistema de IA</Laranja> da sua empresa</Titulo>
        <div className="relative mx-auto mt-12 max-w-3xl">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,.25),transparent)] blur-2xl" />
          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3">
            {ECOSSISTEMA.map(({ Icone, nome }) => (
              <div key={nome} className={`${cartao} flex flex-col items-center gap-3 px-3 py-6 text-center`}>
                <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
                <span className="text-[15px] font-bold text-[#FAFAF9]">{nome}</span>
              </div>
            ))}
          </div>
          <div className={`${cartaoDestaque} relative mt-3 flex items-center justify-center gap-3 px-5 py-4 text-center`}>
            <BrainCircuit size={22} aria-hidden className="flex-shrink-0 text-[#FB923C]" />
            <p className="text-[15px] font-semibold text-[#FAFAF9]">Uma estrutura de inteligência artificial conectada aos processos, conhecimentos e sistemas da empresa.</p>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-[17px] leading-relaxed text-[#D6D3D1]">
          Não se trata de criar ferramentas isoladas, mas de construir uma infraestrutura de IA que possa evoluir junto com o negócio.
        </p>
      </Secao>

      {/* 09 — O que entregamos */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>O que entregamos</Etiqueta>
          <Titulo className="mt-4">Da identificação das oportunidades <Laranja>à implementação.</Laranja></Titulo>
        </div>
        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-[#FFFFFF]/[.08]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F97316]/[.1] text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">
                <th scope="col" className="px-4 py-3 sm:px-5">Entregável</th>
                <th scope="col" className="px-4 py-3 sm:px-5">Objetivo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FFFFFF]/[.08]">
              {ENTREGAVEIS.map(([entregavel, objetivo]) => (
                <tr key={entregavel} className="align-top">
                  <th scope="row" className="w-[45%] px-4 py-4 text-[15px] font-bold text-[#FAFAF9] sm:w-[42%] sm:px-5">{entregavel}</th>
                  <td className="px-4 py-4 text-[15px] leading-relaxed text-[#D6D3D1] sm:px-5">{objetivo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-[#78716C]">O escopo é personalizado conforme o diagnóstico de cada empresa.</p>
      </Secao>

      {/* 10 — Como funciona a contratação */}
      <Secao>
        <Titulo className="text-center">Como funciona a <Laranja>contratação</Laranja></Titulo>
        <ol className="mx-auto mt-12 max-w-3xl space-y-3">
          {ETAPAS.map((e, i) => (
            <li key={e.titulo} className={`${cartao} flex gap-4 p-5`}>
              <span className={`${tituloFonte} flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-[#F97316]/40 bg-[#F97316]/[.12] text-lg text-[#FB923C]`}>{i + 1}</span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">Etapa {i + 1}</p>
                <h3 className="mt-0.5 text-lg font-bold text-[#FAFAF9]">{e.titulo}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Secao>

      {/* 11 — Para quem é */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Para quem é essa solução?</Etiqueta>
          <Titulo className="mt-4">Para empresas que desejam crescer <Laranja>sem aumentar proporcionalmente seus custos</Laranja> e sua complexidade operacional.</Titulo>
          <p className="mt-6 text-[17px] leading-relaxed text-[#D6D3D1]">Especialmente negócios que possuem equipes administrativas, comerciais ou operacionais, diferentes sistemas de gestão, grande volume de informações e processos com potencial de automação.</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/[.08] px-4 py-2 text-[15px] font-semibold text-[#FAFAF9]">
            <Check size={16} strokeWidth={3} aria-hidden className="flex-shrink-0 text-[#FB923C]" />
            Não é necessário que sua empresa já utilize inteligência artificial. A implantação pode começar do zero.
          </p>
        </div>
      </Secao>

      {/* 12 — Sobre o especialista */}
      <Secao>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] md:gap-14">
          <div className="relative mx-auto w-full max-w-[280px]">
            <div aria-hidden className="absolute inset-4 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,.3),transparent)] blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/implantacao-ia/especialista.webp" alt="Taian Marques" width={640} height={780} loading="lazy" decoding="async" className="relative aspect-[640/780] w-full rounded-3xl object-cover ring-1 ring-[#F97316]/40" />
          </div>
          <div>
            <Etiqueta>Sobre o especialista</Etiqueta>
            <p className={`${tituloFonte} mt-4 text-3xl text-[#FAFAF9]`}>Taian Marques</p>
            <p className="mt-1 text-lg font-medium text-[#FB923C]">Fundador do FluxVenda</p>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-[#D6D3D1]">
              <p>Especialista em estratégia comercial, processos, automações e inteligência artificial aplicada a negócios.</p>
              <p>Minha atuação está focada em identificar gargalos empresariais e construir soluções que integrem pessoas, processos e tecnologia para aumentar a eficiência, melhorar margens e gerar crescimento.</p>
              <p>Mais do que implementar ferramentas, buscamos transformar a inteligência artificial em resultados empresariais mensuráveis.</p>
            </div>
          </div>
        </div>
      </Secao>

      {/* 13 — Chamada final */}
      <Secao>
        <div className={`${cartaoDestaque} mx-auto max-w-3xl px-6 py-12 text-center sm:px-10`}>
          <Etiqueta>O futuro da sua operação começa agora</Etiqueta>
          <Titulo className="mt-4">Sua empresa não precisa apenas utilizar IA. <Laranja>Precisa ter IA trabalhando por ela.</Laranja></Titulo>
          <p className="mt-5 text-lg text-[#D6D3D1]">Descubra quais processos podem ser automatizados, onde existem oportunidades de redução de custos e como a inteligência artificial pode aumentar a capacidade produtiva do seu negócio.</p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <Botao texto="SOLICITAR DIAGNÓSTICO DE IA" href={WHATSAPP} grande className="w-full sm:w-auto" />
            <p className="text-sm text-[#A8A29E]">Uma análise personalizada das oportunidades de IA na sua empresa.</p>
          </div>
        </div>
      </Secao>

      <Rodape />
    </div>
  );
}
