import type { Metadata } from "next";
import {
  ArrowRight, BookOpen, Bot, BrainCircuit, Briefcase, Building, Building2, Car, ChartLine, Check, ChevronDown, Compass, Factory,
  Handshake, Library, Megaphone, MessagesSquare, Plug, Route, Search, Settings2, ShoppingBag, Sparkles, Stethoscope, Truck,
  UserPlus, Wallet, Warehouse, Workflow, Wrench, X,
} from "lucide-react";
import { fontesVendaEscondida } from "@/app/fontes-venda-escondida";
import {
  Etiqueta, FotoTopo, FundoTopo, Laranja, Rodape, Secao, Selo, Titulo, cartao, cartaoDestaque, iconeCaixa, tituloFonte,
} from "../_marca-taian/ui";
import { Calculadora } from "./Calculadora";
import { BotaoDiagnostico, FormDiagnostico } from "./Diagnostico";

// Landing "Implantação de IA para Empresas" (/implantacao-ia). Mesmo visual das landings Máquina de
// Vendas / IA para Equipes. Textos enviados pelo Taian. "Agendar diagnóstico" abre um formulário curto
// de qualificação que envia as respostas pelo WhatsApp.

export const metadata: Metadata = {
  title: "Implantação de IA para Empresas · Taian Marques",
  description: "Mapeamos sua empresa função por função, definimos o que a inteligência artificial assume primeiro e implementamos junto com sua equipe, com acompanhamento 100% individual.",
  openGraph: {
    title: "Implantação de inteligência artificial para empresas",
    description: "Coloque a inteligência artificial para trabalhar dentro da sua empresa.",
    images: [{ url: "/implantacao-ia/foto.webp", width: 760, height: 1000, alt: "Taian Marques" }],
  },
};

export const viewport = { themeColor: "#0C0907", colorScheme: "dark" as const };

const DORES = [
  "Colaboradores gastando horas em tarefas repetitivas.",
  "Gestores sobrecarregados com atividades operacionais.",
  "Relatórios e análises produzidos manualmente.",
  "Clientes esperando por atendimento.",
  "Informações espalhadas em diferentes sistemas.",
  "Processos que dependem excessivamente de determinadas pessoas.",
  "Custos operacionais aumentando junto com o faturamento.",
  "Ferramentas de IA contratadas, mas pouco aproveitadas.",
];

const SOLUCOES = [
  { Icone: Bot, titulo: "Agentes de IA", texto: "Especialistas digitais capazes de executar tarefas, analisar informações e auxiliar seus colaboradores." },
  { Icone: Sparkles, titulo: "Skills empresariais", texto: "Transformamos o conhecimento, os métodos e os procedimentos da sua empresa em habilidades reutilizáveis pela IA." },
  { Icone: Plug, titulo: "MCPs e integrações", texto: "Conectamos a inteligência artificial aos sistemas, documentos e ferramentas compatíveis da sua operação." },
  { Icone: Workflow, titulo: "Automações inteligentes", texto: "Criamos fluxos automatizados para reduzir tarefas manuais, retrabalho e desperdícios." },
  { Icone: Library, titulo: "Base de conhecimento", texto: "Organizamos as informações da empresa para que a IA trabalhe com o contexto do seu negócio." },
  { Icone: ChartLine, titulo: "Inteligência empresarial", texto: "Utilizamos IA para analisar indicadores, identificar gargalos e apoiar decisões estratégicas." },
];

const IMPLANTACAO = [
  { titulo: "Mapeamos sua empresa", texto: "Analisamos cada departamento, função, responsabilidade e atividade executada pelos seus colaboradores. Identificamos gargalos, desperdícios e tarefas repetitivas." },
  { titulo: "Definimos o que a IA assume primeiro", texto: "Priorizamos as atividades com maior potencial de redução de custos, ganho de produtividade e retorno sobre o investimento." },
  { titulo: "Construímos suas soluções de IA", texto: "Desenvolvemos agentes, Skills, integrações e automações personalizadas para os processos da sua empresa." },
  { titulo: "Implementamos junto com sua equipe", texto: "Colocamos as soluções em funcionamento, capacitamos os colaboradores e incorporamos a IA às rotinas de trabalho." },
  { titulo: "Acompanhamos os resultados", texto: "Monitoramos os indicadores, realizamos ajustes e identificamos novas oportunidades, com acompanhamento 100% individual." },
];

// Cores de cada classificação (usadas nos cartões e nos selos da tabela)
const CLASSES = {
  Eliminar: { texto: "Atividades que consomem recursos, mas não geram valor.", cor: "text-[#F87171] border-[#F87171]/40 bg-[#F87171]/[.1]" },
  Automatizar: { texto: "Atividades que podem ser executadas pela inteligência artificial com controles adequados.", cor: "text-[#FB923C] border-[#FB923C]/45 bg-[#FB923C]/[.12]" },
  Potencializar: { texto: "Atividades que podem ser executadas com maior produtividade utilizando IA.", cor: "text-[#FCD34D] border-[#FCD34D]/40 bg-[#FCD34D]/[.1]" },
  Preservar: { texto: "Atividades que precisam continuar sob responsabilidade humana.", cor: "text-[#6EE7B7] border-[#6EE7B7]/40 bg-[#6EE7B7]/[.1]" },
} as const;
type Classe = keyof typeof CLASSES;

const MAPEAMENTO: [string, string, Classe][] = [
  ["SDR", "Qualificação de clientes", "Automatizar"],
  ["Vendedor", "Negociação comercial", "Potencializar"],
  ["Financeiro", "Consolidação de relatórios", "Automatizar"],
  ["Marketing", "Análise de campanhas", "Potencializar"],
  ["Administrativo", "Preenchimento de documentos", "Automatizar"],
  ["RH", "Integração de colaboradores", "Potencializar"],
  ["Gestor", "Análise de indicadores", "Potencializar"],
  ["Diretor", "Decisões estratégicas", "Preservar"],
];

const DEPARTAMENTOS = [
  { Icone: Handshake, titulo: "Comercial e vendas", itens: ["Atendimento e qualificação de clientes", "Agentes SDR", "Follow-up automatizado", "Recuperação de oportunidades", "Análise de desempenho dos vendedores", "Geração de propostas comerciais"] },
  { Icone: Wallet, titulo: "Financeiro", itens: ["Análise de fluxo de caixa", "Identificação de desperdícios", "Análise de custos e margens", "Classificação de informações financeiras", "Geração de relatórios gerenciais"] },
  { Icone: Megaphone, titulo: "Marketing", itens: ["Análise de campanhas de tráfego pago", "Identificação de desperdícios em anúncios", "Pesquisa de mercado e concorrência", "Planejamento de campanhas", "Produção de conteúdo"] },
  { Icone: UserPlus, titulo: "Recursos humanos", itens: ["Apoio ao recrutamento", "Onboarding de colaboradores", "Assistente de conhecimento interno", "Treinamentos personalizados", "Padronização de procedimentos"] },
  { Icone: Settings2, titulo: "Administrativo e operacional", itens: ["Automação de tarefas repetitivas", "Análise e organização de documentos", "Criação de procedimentos operacionais", "Integração entre sistemas", "Geração de relatórios"] },
  { Icone: Briefcase, titulo: "Diretoria e gestão", itens: ["Agentes especializados em gestão", "Análise de indicadores empresariais", "Identificação de gargalos", "Planejamento estratégico", "Apoio à tomada de decisões"] },
];

const ECOSSISTEMA = [
  { Icone: Bot, nome: "Agentes" },
  { Icone: Sparkles, nome: "Skills" },
  { Icone: Plug, nome: "MCPs" },
  { Icone: Workflow, nome: "Automações" },
  { Icone: BookOpen, nome: "Conhecimento" },
  { Icone: Route, nome: "Integrações" },
];

const METODO = [
  { titulo: "Questionar", texto: "Por que esse processo existe?" },
  { titulo: "Eliminar", texto: "O que não gera valor precisa ser removido." },
  { titulo: "Simplificar", texto: "Menos etapas, menos complexidade e menos retrabalho." },
  { titulo: "Acelerar", texto: "Otimizamos os processos que realmente importam." },
  { titulo: "Automatizar", texto: "Implementamos IA nos processos preparados para receber tecnologia." },
];

const ACOMPANHAMENTO = [
  "Diagnóstico exclusivo da sua empresa",
  "Mapeamento de funções e atividades",
  "Plano de implantação personalizado",
  "Desenvolvimento de soluções específicas",
  "Reuniões individuais de acompanhamento",
  "Capacitação da sua equipe",
  "Monitoramento de indicadores",
  "Ajustes e evolução das soluções",
];

const ENTREGAVEIS: [string, string][] = [
  ["Diagnóstico empresarial", "Identificação de gargalos e oportunidades"],
  ["Mapeamento função por função", "Análise das atividades dos colaboradores"],
  ["Matriz de oportunidades de IA", "Priorização das soluções"],
  ["Plano de implantação", "Cronograma e etapas de execução"],
  ["Agentes de IA", "Especialistas digitais personalizados"],
  ["Skills empresariais", "Conhecimento e processos estruturados"],
  ["MCPs e integrações", "Conexão com sistemas compatíveis"],
  ["Automações", "Redução de atividades manuais"],
  ["Base de conhecimento", "Organização das informações internas"],
  ["Treinamento da equipe", "Capacitação prática dos colaboradores"],
  ["Indicadores de desempenho", "Acompanhamento da produtividade"],
  ["Acompanhamento individual", "Ajustes e evolução da implantação"],
];

const ANTES_DEPOIS: [string, string][] = [
  ["Processos manuais e repetitivos", "Processos automatizados quando viável"],
  ["Colaboradores sobrecarregados", "Colaboradores auxiliados por IA"],
  ["Informações descentralizadas", "Conhecimento organizado"],
  ["Relatórios demorados", "Análises assistidas por IA"],
  ["Dependência excessiva de pessoas", "Processos e conhecimentos padronizados"],
  ["Ferramentas desconectadas", "Sistemas integrados"],
  ["Decisões baseadas em percepção", "Decisões apoiadas por dados"],
  ["Crescimento dependente de novas contratações", "Maior capacidade produtiva"],
];

const SEGMENTOS = [
  { Icone: Factory, nome: "Indústrias" },
  { Icone: ShoppingBag, nome: "Varejo" },
  { Icone: Stethoscope, nome: "Clínicas" },
  { Icone: Car, nome: "Concessionárias" },
  { Icone: Building2, nome: "Imobiliárias" },
  { Icone: Building, nome: "Escritórios" },
  { Icone: Warehouse, nome: "Distribuidoras" },
  { Icone: Truck, nome: "Logística" },
  { Icone: Wrench, nome: "Prestadores de serviços" },
];

const DIAGNOSTICO = [
  { Icone: Compass, titulo: "Entender sua operação", texto: "Conhecer sua estrutura, departamentos e principais desafios." },
  { Icone: Search, titulo: "Identificar gargalos", texto: "Entender onde sua empresa perde tempo, dinheiro e produtividade." },
  { Icone: BrainCircuit, titulo: "Identificar oportunidades de IA", texto: "Avaliar quais processos possuem maior potencial de automação." },
  { Icone: Route, titulo: "Definir os próximos passos", texto: "Apresentar uma direção inicial para a implantação de IA na sua empresa." },
];

const FAQ: [string, string][] = [
  ["Minha empresa precisa saber utilizar inteligência artificial?", "Não. A implantação pode começar do zero, incluindo a capacitação dos colaboradores."],
  ["Preciso trocar os sistemas que utilizo atualmente?", "Não necessariamente. Avaliamos a possibilidade de integrar a inteligência artificial às ferramentas já utilizadas pela empresa."],
  ["A implantação é personalizada?", "Sim. Cada projeto é desenvolvido conforme os processos, funções, objetivos e necessidades da empresa."],
  ["Quanto tempo dura a implantação?", "O prazo depende da quantidade de departamentos, da complexidade dos processos e das soluções priorizadas no diagnóstico."],
  ["A IA vai substituir meus colaboradores?", "O objetivo principal é aumentar a capacidade produtiva da equipe, reduzindo tarefas manuais e potencializando o trabalho humano."],
  ["Como funciona a segurança das informações?", "A implantação considera permissões de acesso, proteção de dados, políticas internas e supervisão humana."],
  ["Qual é o investimento?", "O investimento é definido após o diagnóstico, considerando a complexidade e o escopo do projeto."],
  ["Existe acompanhamento após a implantação?", "O projeto contempla acompanhamento individual durante a implantação. A continuidade do suporte e da evolução das soluções será definida na proposta comercial."],
];

function Destaque({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`${tituloFonte} mx-auto max-w-3xl border-l-2 border-[#F97316] pl-4 text-xl leading-snug text-[#FAFAF9] sm:text-2xl ${className}`}>{children}</p>;
}

function SeloClasse({ classe }: { classe: Classe }) {
  return <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[13px] font-semibold ${CLASSES[classe].cor}`}>{classe}</span>;
}

function TabelaDupla({ colunas, linhas, larguraPrimeira = "w-[45%] sm:w-[42%]" }: { colunas: [string, string]; linhas: [string, string][]; larguraPrimeira?: string }) {
  return (
    <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-[#FFFFFF]/[.08]">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-[#F97316]/[.1] text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">
            <th scope="col" className="px-4 py-3 sm:px-5">{colunas[0]}</th>
            <th scope="col" className="px-4 py-3 sm:px-5">{colunas[1]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#FFFFFF]/[.08]">
          {linhas.map(([a, b]) => (
            <tr key={a} className="align-top">
              <th scope="row" className={`${larguraPrimeira} px-4 py-4 text-[15px] font-bold text-[#FAFAF9] sm:px-5`}>{a}</th>
              <td className="px-4 py-4 text-[15px] leading-relaxed text-[#D6D3D1] sm:px-5">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ImplantacaoIaPage() {
  return (
    <div className={`${fontesVendaEscondida} min-h-dvh overflow-x-clip bg-[#0C0907] font-[family-name:var(--ve-texto)] text-[#FAFAF9] antialiased [color-scheme:dark]`}>
      {/* 01 — Primeira dobra */}
      <header className="relative overflow-hidden">
        <FundoTopo />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 md:pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-6">
          <div className="text-center lg:text-left">
            <Selo>Implantação de inteligência artificial para empresas</Selo>
            <h1 className={`${tituloFonte} mt-5 text-balance text-[2.1rem] leading-[1.07] sm:text-5xl lg:text-[3.3rem]`}>
              Coloque a inteligência artificial <Laranja>para trabalhar dentro da sua empresa.</Laranja>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#D6D3D1] sm:text-lg lg:mx-0">
              Mapeamos sua empresa função por função, definimos o que a inteligência artificial assume primeiro e implementamos junto com sua equipe, com acompanhamento 100% individual.
            </p>
            <ul className="mx-auto mt-6 grid max-w-xl gap-2 text-left sm:grid-cols-2 lg:mx-0">
              {["Reduza custos operacionais", "Aumente a produtividade da sua equipe", "Automatize processos e tarefas repetitivas", "Aumente sua capacidade operacional sem ampliar proporcionalmente sua estrutura"].map(t => (
                <li key={t} className="flex items-center gap-2.5 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-3.5 py-2.5 text-[15px] font-medium leading-snug text-[#FAFAF9]">
                  <Check size={16} strokeWidth={3} aria-hidden className="flex-shrink-0 text-[#FB923C]" />{t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <BotaoDiagnostico className="w-full sm:w-auto" />
              <p className="text-sm text-[#A8A29E]">Descubra onde a inteligência artificial pode gerar mais resultados para sua empresa.</p>
            </div>
          </div>
          <FotoTopo src="/implantacao-ia/foto.webp" alt="Taian Marques" width={760} height={1000} />
        </div>
      </header>

      {/* 02 — Dor */}
      <Secao>
        <div className="mx-auto max-w-3xl">
          <Titulo>Quanto tempo e dinheiro sua empresa perde com atividades que <Laranja>a inteligência artificial poderia assumir?</Laranja></Titulo>
          <p className="mt-6 text-lg leading-relaxed text-[#D6D3D1]">
            Sua empresa pode estar operando com custos maiores do que o necessário, simplesmente pela forma como seus processos são executados.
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
        <Destaque className="mt-10">Antes de contratar mais pessoas, aumentar seus custos ou ampliar sua estrutura, descubra o que a inteligência artificial pode assumir dentro da sua operação.</Destaque>
      </Secao>

      {/* 03 — Solução */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Não ensinamos apenas sua empresa a utilizar IA. <Laranja>Implementamos IA dentro dela.</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Construímos uma estrutura personalizada de inteligência artificial, conectada aos processos, conhecimentos, sistemas e objetivos do seu negócio.</p>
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

      {/* 04 — Como funciona a implantação */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Como funciona nossa implantação</Etiqueta>
          <Titulo className="mt-4">Mapeamos sua empresa <Laranja>função por função.</Laranja></Titulo>
          <div className="mt-5 space-y-3 text-lg leading-relaxed text-[#D6D3D1]">
            <p>Não existe uma implantação genérica de inteligência artificial. Cada empresa possui uma estrutura, processos, desafios e oportunidades diferentes.</p>
            <p>Por isso, nossa implantação é personalizada em cinco etapas.</p>
          </div>
        </div>
        <ol className="relative mx-auto mt-12 max-w-3xl space-y-4 before:absolute before:bottom-6 before:left-[1.375rem] before:top-6 before:w-px before:bg-[linear-gradient(180deg,rgba(249,115,22,.6),rgba(249,115,22,.1))] sm:before:left-[1.625rem]">
          {IMPLANTACAO.map((e, i) => (
            <li key={e.titulo} className="relative flex gap-4 sm:gap-5">
              <span className={`${tituloFonte} relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-[#F97316]/50 bg-[#1C100A] text-lg text-[#FB923C] sm:h-[3.25rem] sm:w-[3.25rem] sm:text-xl`}>{String(i + 1).padStart(2, "0")}</span>
              <div className={`${cartao} min-w-0 flex-1 p-5`}>
                <h3 className="text-lg font-bold text-[#FAFAF9]">{e.titulo}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Secao>

      {/* 05 — O que a IA pode assumir */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>O que a inteligência artificial pode assumir?</Etiqueta>
          <Titulo className="mt-4">Cada função da sua empresa possui <Laranja>oportunidades de aplicação de IA.</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Durante o diagnóstico, classificamos as atividades dos seus colaboradores para identificar o que pode ser eliminado, automatizado, potencializado ou preservado.</p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(CLASSES) as Classe[]).map(c => (
            <li key={c} className={`${cartao} p-5`}>
              <SeloClasse classe={c} />
              <p className="mt-3 text-[15px] leading-relaxed text-[#D6D3D1]">{CLASSES[c].texto}</p>
            </li>
          ))}
        </ul>

        <h3 className={`${tituloFonte} mt-14 text-center text-xl text-[#FAFAF9] sm:text-2xl`}>Exemplo de mapeamento de funções</h3>
        <div className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-2xl border border-[#FFFFFF]/[.08]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F97316]/[.1] text-xs font-semibold uppercase tracking-[0.12em] text-[#FB923C]">
                <th scope="col" className="px-3 py-3 sm:px-5">Função</th>
                <th scope="col" className="px-3 py-3 sm:px-5">Atividade</th>
                <th scope="col" className="px-3 py-3 sm:px-5">Aplicação da IA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FFFFFF]/[.08]">
              {MAPEAMENTO.map(([funcao, atividade, classe]) => (
                <tr key={funcao} className="align-middle">
                  <th scope="row" className="px-3 py-3.5 text-[14px] font-bold text-[#FAFAF9] sm:px-5 sm:text-[15px]">{funcao}</th>
                  <td className="px-3 py-3.5 text-[14px] leading-snug text-[#D6D3D1] sm:px-5 sm:text-[15px]">{atividade}</td>
                  <td className="px-3 py-3.5 sm:px-5"><SeloClasse classe={classe} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-center text-sm text-[#78716C]">Exemplo ilustrativo. Cada atividade será avaliada conforme sua complexidade, seus riscos e os processos da empresa.</p>
        <div className={`${cartaoDestaque} mx-auto mt-10 max-w-3xl px-6 py-7 text-center`}>
          <p className={`${tituloFonte} text-xl text-[#FAFAF9] sm:text-2xl`}>Não automatizamos cargos. <Laranja>Redesenhamos a execução das atividades.</Laranja></p>
          <p className="mt-3 text-[16px] leading-relaxed text-[#D6D3D1]">O objetivo é aumentar a capacidade produtiva da empresa, liberando seus colaboradores para atividades que realmente geram valor.</p>
        </div>
      </Secao>

      {/* 06 — Departamentos */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Aplicação por departamento</Etiqueta>
          <Titulo className="mt-4">Inteligência artificial trabalhando <Laranja>em toda a sua empresa.</Laranja></Titulo>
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

      {/* 07 — Estrutura própria de IA */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Sua própria estrutura de inteligência artificial</Etiqueta>
          <Titulo className="mt-4">Imagine ter uma equipe de <Laranja>especialistas digitais</Laranja> dentro da sua empresa.</Titulo>
        </div>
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
            <p className="text-[15px] font-semibold text-[#FAFAF9]">Ecossistema personalizado de inteligência artificial empresarial.</p>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-[17px] leading-relaxed text-[#D6D3D1]">
          Em vez de utilizar ferramentas isoladas, sua empresa passa a contar com uma estrutura de IA conectada ao conhecimento do negócio, aos processos internos e aos sistemas utilizados pelos colaboradores, conforme as integrações disponíveis.
        </p>
      </Secao>

      {/* 08 — Calculadora */}
      <Secao id="calculadora">
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Calculadora de produtividade</Etiqueta>
          <Titulo className="mt-4">Quanto custa o tempo <Laranja>desperdiçado na sua empresa?</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Descubra o potencial de capacidade produtiva que sua empresa pode recuperar com a implantação de inteligência artificial.</p>
          <p className={`${tituloFonte} mt-6 text-xl text-[#FAFAF9]`}>Simule o potencial da sua operação</p>
        </div>
        <div className="mt-10"><Calculadora /></div>
        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className={`${tituloFonte} text-xl text-[#FAFAF9] sm:text-2xl`}>Descubra o potencial real de aplicação de IA na sua empresa.</p>
          <BotaoDiagnostico className="w-full sm:w-auto" />
        </div>
      </Secao>

      {/* 09 — Metodologia */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Nossa metodologia</Etiqueta>
          <Titulo className="mt-4">Automatizar um processo inútil não resolve nada. <Laranja>Só faz o erro acontecer mais rápido.</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">
            Por isso, utilizamos o <strong className="font-bold text-[#FB923C]">Método ZERO™</strong>, uma metodologia que prepara os processos da empresa antes da implantação de inteligência artificial.
          </p>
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
        <Destaque className="mt-10">A inteligência artificial deve multiplicar a eficiência da sua empresa, não os problemas que ela já possui.</Destaque>
      </Secao>

      {/* 10 — Acompanhamento 100% individual */}
      <Secao>
        <div className={`${cartaoDestaque} px-5 py-10 sm:px-10`}>
          <div className="mx-auto max-w-3xl text-center">
            <Etiqueta>Acompanhamento 100% individual · Implantação personalizada</Etiqueta>
            <Titulo className="mt-4">Não entregamos um manual e <Laranja>deixamos você implementar sozinho.</Laranja></Titulo>
            <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Trabalhamos diretamente com você e sua equipe, desde o mapeamento inicial até a implementação das soluções de inteligência artificial.</p>
          </div>
          <ul className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {ACOMPANHAMENTO.map(a => (
              <li key={a} className="flex items-center gap-3 rounded-xl border border-[#FFFFFF]/10 bg-[#0C0907]/60 px-4 py-3 text-[15px] font-medium text-[#FAFAF9]">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#F97316]/20 text-[#FB923C]"><Check size={14} strokeWidth={3} aria-hidden /></span>{a}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className={`${tituloFonte} text-xl text-[#FAFAF9] sm:text-2xl`}>Sua empresa. Seus processos. <Laranja>Sua própria estrutura de IA.</Laranja></p>
            <BotaoDiagnostico className="w-full sm:w-auto" />
          </div>
        </div>
      </Secao>

      {/* 11 — O que sua empresa recebe */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>O que sua empresa recebe</Etiqueta>
          <Titulo className="mt-4">Da estratégia <Laranja>à implementação.</Laranja></Titulo>
        </div>
        <TabelaDupla colunas={["Entregável", "Aplicação"]} linhas={ENTREGAVEIS} />
        <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-[#78716C]">Os entregáveis são definidos conforme as necessidades da empresa e o escopo contratado.</p>
      </Secao>

      {/* 12 — Antes e depois */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>O antes e depois da implantação</Etiqueta>
          <Titulo className="mt-4">Uma nova forma de <Laranja>operar sua empresa.</Laranja></Titulo>
        </div>
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-[#FFFFFF]/[.08]">
          <div className="hidden grid-cols-2 sm:grid">
            <p className="bg-[#FFFFFF]/[.03] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#A8A29E]">Antes</p>
            <p className="bg-[#F97316]/[.1] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FB923C]">Depois</p>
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
      </Secao>

      {/* 13 — Para quem é */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>Para quem é essa implantação?</Etiqueta>
          <Titulo className="mt-4">Para empresas que desejam crescer <Laranja>sem multiplicar seus custos operacionais.</Laranja></Titulo>
        </div>
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
          {SEGMENTOS.map(({ Icone, nome }) => (
            <li key={nome} className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.04] px-4 py-2.5 text-[15px] font-medium text-[#FAFAF9]">
              <Icone size={17} aria-hidden className="text-[#FB923C]" />{nome}
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-8 max-w-2xl space-y-5 text-center">
          <p className="text-[17px] leading-relaxed text-[#D6D3D1]">Especialmente empresas que possuem equipes, processos recorrentes, diferentes departamentos e desejam aumentar a eficiência utilizando inteligência artificial.</p>
          <p className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/[.08] px-4 py-2 text-[15px] font-semibold text-[#FAFAF9]">
            <Check size={16} strokeWidth={3} aria-hidden className="flex-shrink-0 text-[#FB923C]" />
            Não é necessário que sua empresa já utilize IA ou possua uma equipe de tecnologia.
          </p>
        </div>
      </Secao>

      {/* 14 — Sobre o especialista */}
      <Secao>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] md:gap-14">
          <div className="relative mx-auto w-full max-w-[280px]">
            <div aria-hidden className="absolute inset-4 rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,.3),transparent)] blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/implantacao-ia/especialista.webp" alt="Taian Marques" width={640} height={780} loading="lazy" decoding="async" className="relative aspect-[640/780] w-full rounded-3xl object-cover ring-1 ring-[#F97316]/40" />
          </div>
          <div>
            <Etiqueta>Sobre o especialista</Etiqueta>
            <h2 className={`${tituloFonte} mt-4 text-2xl text-[#FAFAF9] sm:text-3xl`}>Quem estará à frente da implantação?</h2>
            <p className={`${tituloFonte} mt-4 text-2xl text-[#FB923C]`}>Taian Marques</p>
            <p className="mt-0.5 text-[16px] font-medium text-[#D6D3D1]">Fundador do FluxVenda</p>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-[#D6D3D1]">
              <p>Especialista em estratégia comercial, processos, automações e inteligência artificial aplicada a negócios.</p>
              <p>Minha atuação está voltada à identificação de gargalos empresariais e à construção de soluções que integram pessoas, processos, dados e tecnologia.</p>
              <p>Acredito que a inteligência artificial não deve ser implementada simplesmente porque é uma tendência, mas porque pode resolver problemas reais, reduzir desperdícios e melhorar os resultados das empresas.</p>
            </div>
          </div>
        </div>
      </Secao>

      {/* 15 — O que acontece no diagnóstico */}
      <Secao>
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta>O que acontece no diagnóstico?</Etiqueta>
          <Titulo className="mt-4">O primeiro passo para transformar sua operação <Laranja>começa com uma conversa.</Laranja></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D6D3D1]">Durante o diagnóstico, vamos entender a realidade da sua empresa e identificar as principais oportunidades de aplicação de inteligência artificial.</p>
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIAGNOSTICO.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className={`${cartao} p-5`}>
              <span className={iconeCaixa}><Icone size={20} aria-hidden /></span>
              <h3 className="mt-4 text-lg font-bold text-[#FAFAF9]">{titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[#A8A29E]">{texto}</p>
            </li>
          ))}
        </ol>
      </Secao>

      {/* 16 — Perguntas frequentes */}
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
          <Etiqueta>O próximo nível da sua empresa</Etiqueta>
          <Titulo className="mt-4">Sua empresa não precisa apenas utilizar inteligência artificial. <Laranja>Precisa ter inteligência artificial trabalhando por ela.</Laranja></Titulo>
          <p className="mt-5 text-lg text-[#D6D3D1]">Descubra quais atividades podem ser automatizadas, onde existem oportunidades de redução de custos e como aumentar a capacidade produtiva da sua operação.</p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <BotaoDiagnostico className="w-full sm:w-auto" />
            <p className="text-sm text-[#A8A29E]">Implantação personalizada. Acompanhamento 100% individual.</p>
          </div>
        </div>
      </Secao>

      <Rodape />
      <FormDiagnostico />
    </div>
  );
}
