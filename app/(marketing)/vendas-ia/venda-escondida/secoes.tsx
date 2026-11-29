import type { ReactNode } from "react";
import {
  ArrowRight, Check, CircleDollarSign, FileQuestion, Lock, Megaphone, MessageCircleQuestion, Plus,
  Search, TrendingDown, Zap,
} from "lucide-react";
import { CapaManual, CelularConversa, Checklist7Dias, FolhaDoc, JanelaPrompt, Planilha } from "./Mockups";
import { MotionConversas } from "./MotionConversas";
import { RevenueCalculator } from "./RevenueCalculator";
import { ESTUDOS_DE_CASO, IMAGENS, LEGAL, PRODUTO } from "./config";

// Seções da landing "Venda Escondida", na ordem do briefing. Corpo em fundo claro; fundo escuro
// só na primeira dobra (Hero) e na oferta. Todas as cores de texto são definidas explicitamente.

// ── Base ─────────────────────────────────────────────────────────────────────────────────────

export const fonteTitulo = "font-[family-name:var(--ve-titulo)] font-extrabold";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Secao({ id, fundo = "branco", children, className = "" }: { id?: string; fundo?: "branco" | "cinza"; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`${fundo === "cinza" ? "bg-[#F8FAF9]" : "bg-white"} text-[#111827] ${className}`}>
      <Container className="py-16 sm:py-20 md:py-24">{children}</Container>
    </section>
  );
}

export function Titulo({ children, className = "", escuro = false }: { children: ReactNode; className?: string; escuro?: boolean }) {
  return (
    <h2 className={`${fonteTitulo} text-balance text-[1.75rem] leading-[1.12] sm:text-4xl md:text-[2.75rem] tracking-[-0.025em] ${escuro ? "text-white" : "text-[#111827]"} ${className}`}>
      {children}
    </h2>
  );
}

// Destaque verde: #15803D no claro (contraste AA), #4ADE80 no escuro
export function Verde({ children, escuro = false }: { children: ReactNode; escuro?: boolean }) {
  return <span className={escuro ? "text-[#4ADE80]" : "text-[#15803D]"}>{children}</span>;
}

export function Etiqueta({ children, escuro = false }: { children: ReactNode; escuro?: boolean }) {
  return <p className={`text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] ${escuro ? "text-[#4ADE80]" : "text-[#15803D]"}`}>{children}</p>;
}

export function BotaoCTA({ href, texto, local, grande = false, className = "" }: { href: string; texto: string; local: string; grande?: boolean; className?: string }) {
  return (
    <a
      href={href}
      data-ve-cta={local}
      className={`group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#15803D] text-center font-bold tracking-[0.01em] text-white shadow-[0_12px_32px_-14px_rgba(21,128,61,.75)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#166534] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#4ADE80] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${grande ? "px-6 py-4 text-[15px] sm:px-8 sm:text-lg" : "px-6 py-3.5 text-sm sm:text-base"} ${className}`}
    >
      {texto}
      <ArrowRight size={grande ? 20 : 18} className="flex-shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </a>
  );
}

function Microcopy({ itens, escuro = false, centro = false }: { itens: string[]; escuro?: boolean; centro?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1.5 text-sm ${centro ? "justify-center lg:justify-start" : ""} ${escuro ? "text-[#D1D5DB]" : "text-[#4B5563]"}`}>
      {itens.map(t => <li key={t} className="flex items-center gap-1.5 whitespace-nowrap"><Check size={14} strokeWidth={3} aria-hidden className={escuro ? "text-[#4ADE80]" : "text-[#15803D]"} />{t}</li>)}
    </ul>
  );
}

function SeloIlustrativo({ escuro = false }: { escuro?: boolean }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${escuro ? "bg-white/10 text-[#D1D5DB]" : "bg-[#F3F4F6] text-[#4B5563]"}`}>Exemplo ilustrativo</span>;
}

// ── 01 · Hero ────────────────────────────────────────────────────────────────────────────────

// Com `beneficios`, o topo fica no formato "celular primeiro": centralizado no celular, cartões de
// benefício com check no lugar do parágrafo e o botão antes do visual (cabe na primeira tela).
export function HeroSection({ checkout, preTitulo, titulo, visual, beneficios, foto }: { checkout: string; preTitulo?: string; titulo?: ReactNode; visual?: ReactNode; beneficios?: { sigla?: string; titulo?: string; texto: string }[]; foto?: { celular: string; computador: string; alt: string } }) {
  const compacto = !!beneficios?.length;
  // foto: no celular/tablet vira faixa no alto (o texto sobe por cima do degradê); no computador ocupa
  // a metade direita do topo, de cima a baixo, fundindo com o fundo pela esquerda
  const vis = foto ? null : visual;
  const semVisual = vis === null; // null = topo só com texto (sem motion nem imagem)
  return (
    <section id="topo" className="relative overflow-hidden bg-[#0D1511] text-white">
      <div aria-hidden className="pointer-events-none absolute right-[-10rem] top-[-12rem] z-[1] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(74,222,128,.10),transparent)]" />
      {foto && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={foto.computador} alt={foto.alt} width={1280} height={854} loading="lazy" decoding="async" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[50%] object-cover xl:w-[56%] object-[50%_25%] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_38%),linear-gradient(to_bottom,black_78%,transparent)] lg:block" />
      )}
      {foto && (
        <div className="relative lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={foto.celular} alt={foto.alt} width={840} height={600} fetchPriority="high" decoding="async" className="mx-auto h-[180px] w-full max-w-[560px] object-cover object-[50%_15%] [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] min-[380px]:h-[215px] sm:h-[340px]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(13,21,17,.7)_0%,transparent_22%,transparent_45%,#0D1511_88%)]" />
          <p className={`${fonteTitulo} absolute inset-x-0 top-3 text-center text-base tracking-tight text-white`}>Venda <span className="text-[#4ADE80]">Escondida</span></p>
        </div>
      )}
      <Container className={`relative ${foto ? "z-10 -mt-20 lg:mt-0" : ""} ${compacto ? "pt-4 pb-12 sm:pt-6 sm:pb-20 md:pb-24" : "pt-6 pb-16 sm:pb-20 md:pb-24"}`}>
        <p className={`${fonteTitulo} text-base tracking-tight text-white ${compacto ? "text-center lg:text-left" : ""} ${foto ? "hidden lg:block" : ""}`}>Venda <span className="text-[#4ADE80]">Escondida</span></p>

        <div className={`grid grid-cols-[minmax(0,1fr)] ${foto ? "sm:mt-2 lg:mt-10" : "sm:mt-14"} lg:gap-x-14 lg:gap-y-8 ${semVisual ? (foto ? "lg:max-w-[560px] xl:max-w-[620px]" : "lg:max-w-3xl") : "lg:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)]"} ${compacto ? (foto ? "mt-4 gap-4 sm:gap-6" : "mt-4 gap-6") : "mt-10 gap-10"}`}>
          <div className={`min-w-0 ${compacto ? "text-center lg:text-left" : ""}`}>
            {preTitulo
              ? <p className={`font-semibold leading-snug text-[#4ADE80] ${compacto ? "text-base sm:text-2xl" : "text-xl sm:text-2xl"} ${foto ? "hidden lg:block" : ""}`}>{preTitulo}</p>
              : <Etiqueta escuro>Método de recuperação de vendas pelo WhatsApp</Etiqueta>}
            <h1 className={`${fonteTitulo} text-balance tracking-[-0.035em] text-white ${compacto ? (foto ? "lg:mt-4" : "mt-3 sm:mt-5") : "mt-5"} ${foto ? "lg:text-[3.3rem]! xl:text-[3.6rem]!" : ""} ${titulo ? (compacto ? "text-[2.05rem] leading-[1.06] min-[380px]:text-[2.3rem] sm:text-[3.4rem] lg:text-[4rem]" : "text-[2.3rem] leading-[1.05] min-[380px]:text-[2.55rem] sm:text-[3.4rem] lg:text-[4rem]") : "text-[2.6rem] leading-[1.02] min-[380px]:text-[2.9rem] sm:text-6xl lg:text-[4.5rem]"}`}>
              {titulo ?? <>Tem <span className="text-[#4ADE80]">dinheiro parado</span> no seu WhatsApp.</>}
            </h1>
            {compacto ? (
              <ul className="mx-auto mt-4 max-w-xl space-y-2 text-left sm:mt-6 sm:space-y-2.5 lg:mx-0 lg:mt-6 lg:grid lg:max-w-none lg:grid-cols-3 lg:gap-3 lg:space-y-0">
                {beneficios!.map(b => (
                  <li key={b.texto} className="flex items-center gap-3 rounded-xl border border-[#4ADE80]/35 bg-white/[.04] px-3.5 py-2 sm:py-3 lg:flex-col lg:items-start lg:gap-2.5 lg:p-4">
                    {b.sigla
                      ? <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#4ADE80] font-[family-name:var(--ve-titulo)] text-sm font-extrabold text-[#0D1511]">{b.sigla}</span>
                      : <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#4ADE80] text-[#0D1511]"><Check size={15} strokeWidth={3.5} aria-hidden /></span>}
                    <span className="leading-snug">
                      {b.titulo && <span className="block text-[13px] font-bold uppercase tracking-[0.1em] text-[#4ADE80]">{b.titulo}</span>}
                      <span className="block text-[15px] text-white sm:text-base">{b.texto}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <>
                <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#D1D5DB] sm:text-lg">
                  Descubra como transformar orçamentos esquecidos, clientes que sumiram e negociações abandonadas em novas oportunidades de faturamento, <strong className="font-semibold text-white">sem gastar mais dinheiro com anúncios.</strong>
                </p>
                <p className="mt-5 max-w-xl border-l-2 border-[#4ADE80] pl-4 text-base leading-relaxed text-white">
                  Um plano de ação de 7 dias que mostra quem abordar, o que mandar e como conduzir cada negociação.
                </p>
              </>
            )}
          </div>

          {/* Visual (motion ou imagem; visual={null} = sem visual). Sem `beneficios`, no celular fica entre o texto e o botão; com, depois do botão */}
          {!semVisual && <div className={`relative mx-auto w-full max-w-[420px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center ${compacto ? "order-3 mt-3 lg:order-none lg:mt-0" : ""} ${foto ? "hidden lg:block" : ""}`}>
            {vis ?? <>
              <MotionConversas />
              <p className="mt-5 text-center"><SeloIlustrativo escuro /></p>
            </>}
          </div>}

          <div className={`flex flex-col gap-3 lg:col-start-1 lg:row-start-2 ${compacto ? "order-2 items-center lg:order-none lg:items-start" : "items-start"}`}>
            <BotaoCTA href={checkout} local="hero" texto="QUERO RECUPERAR MINHAS VENDAS" grande className="w-full sm:w-auto" />
            <Microcopy escuro centro={compacto} itens={["Acesso imediato", "Pagamento único", "Garantia de 7 dias", "Serve para qualquer segmento"]} />
          </div>
        </div>
      </Container>
    </section>
  );
}

// ── 03 · Identificação ───────────────────────────────────────────────────────────────────────

const SITUACOES = [
  { Icone: FileQuestion, texto: "Você envia orçamentos e nunca recebe uma resposta." },
  { Icone: CircleDollarSign, texto: "Os clientes perguntam preço e desaparecem." },
  { Icone: Megaphone, texto: "Você investe em anúncios, mas poucos contatos compram." },
  { Icone: MessageCircleQuestion, texto: "Não sabe o que mandar quando uma negociação esfria." },
  { Icone: TrendingDown, texto: "Precisa vender mais, mas não quer aumentar seus gastos com publicidade." },
];

export function PainSection({ checkout }: { checkout: string }) {
  return (
    <Secao fundo="cinza">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <Titulo>O mês está passando. As contas estão chegando. <Verde>E você precisa vender.</Verde></Titulo>
        <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {SITUACOES.map(({ Icone, texto }) => (
            <li key={texto} className="flex items-start gap-4 py-5">
              <Icone size={22} strokeWidth={1.75} className="mt-0.5 flex-shrink-0 text-[#15803D]" aria-hidden />
              <p className="text-lg leading-snug text-[#111827] sm:text-xl">{texto}</p>
            </li>
          ))}
        </ul>
      </div>
      <p className={`${fonteTitulo} mx-auto mt-14 max-w-4xl text-balance text-center text-xl leading-snug tracking-[-0.015em] text-[#111827] sm:text-2xl md:text-[1.75rem]`}>
        Enquanto você procura novos clientes, oportunidades que já custaram tempo, dinheiro e esforço <Verde>podem estar esquecidas dentro do seu WhatsApp.</Verde>
      </p>
      <div className="mt-10 flex justify-center">
        <BotaoCTA href={checkout} local="identificacao" texto="QUERO ENCONTRAR MINHAS VENDAS ESCONDIDAS" className="w-full sm:w-auto" />
      </div>
    </Secao>
  );
}

// ── 04 · Diagnóstico + calculadora ───────────────────────────────────────────────────────────

const LUGARES = [
  "Clientes que perguntaram preço e sumiram.",
  "Orçamentos sem resposta.",
  "Clientes que disseram que iriam pensar.",
  "Negociações interrompidas.",
  "Clientes antigos com potencial de recompra.",
];

// parte: "lugares" (os 5 lugares) ou "calculadora" separadas; sem parte, as duas juntas
export function DiagnosisSection({ checkout, parte }: { checkout: string; parte?: "lugares" | "calculadora" }) {
  return (
    <Secao>
      {parte !== "calculadora" && (<>
      <div className="max-w-3xl">
        <Etiqueta>Diagnóstico</Etiqueta>
        <Titulo className="mt-4">Existem 5 lugares onde suas próximas vendas <Verde>podem estar escondidas.</Verde></Titulo>
      </div>

      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <ol className="space-y-1">
          {LUGARES.map((l, i) => (
            <li key={l} className="flex items-baseline gap-5 border-b border-[#E5E7EB] py-4 last:border-0">
              <span className={`${fonteTitulo} w-10 flex-shrink-0 text-2xl tabular-nums text-[#15803D]`}>{String(i + 1).padStart(2, "0")}</span>
              <p className="text-lg font-medium leading-snug text-[#111827] sm:text-xl">{l}</p>
            </li>
          ))}
        </ol>
        <div>
          <div className="grid grid-cols-2 items-start gap-4">
            <CelularConversa compacto mensagens={[{ de: "cliente", texto: "Quanto fica o serviço completo?", hora: "3 set" }, { de: "voce", texto: "Fica R$ 1.450, em até 6x.", hora: "3 set" }]} />
            <div className="mt-10">
              <CelularConversa compacto mensagens={[{ de: "voce", texto: "Segue o orçamento que combinamos.", hora: "18 ago" }, { de: "cliente", texto: "Obrigado! Vou ver com meu sócio e te retorno.", hora: "18 ago" }]} />
            </div>
          </div>
          <p className="mt-5 text-center"><SeloIlustrativo /></p>
        </div>
      </div>

      </>)}

      {/* Calculadora */}
      {parte !== "lugares" && (
      <div className={parte ? "" : "mt-20 sm:mt-24"}>
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Quanto dinheiro pode estar <Verde>escondido no seu WhatsApp?</Verde></Titulo>
          <p className="mt-4 text-lg text-[#4B5563]">Preencha com os números do seu negócio.</p>
        </div>
        <div className="mx-auto mt-10 max-w-5xl">
          <RevenueCalculator />
        </div>
        <div className="mt-10 flex flex-col items-center gap-3">
          <BotaoCTA href={checkout} local="calculadora" texto="QUERO APROVEITAR ESSAS OPORTUNIDADES" className="w-full sm:w-auto" />
        </div>
      </div>
      )}
    </Secao>
  );
}

// ── 05 · Método R3 ───────────────────────────────────────────────────────────────────────────

const ETAPAS = [
  { sigla: "R1", nome: "Rastrear", Icone: Search, texto: "Identifique os clientes com maior potencial de compra e saiba exatamente por onde começar." },
  { sigla: "R2", nome: "Reativar", Icone: Zap, texto: "Retome conversas utilizando mensagens estratégicas, sem precisar improvisar ou parecer insistente." },
  { sigla: "R3", nome: "Reconverter", Icone: CircleDollarSign, texto: "Descubra o que impediu a compra, trabalhe objeções e conduza o cliente a uma nova decisão." },
];

export function MethodR3Section({ checkout }: { checkout: string }) {
  return (
    <Secao fundo="cinza">
      <div className="mx-auto max-w-3xl text-center">
        <Etiqueta>O mecanismo</Etiqueta>
        <Titulo className="mt-4">Conheça o <Verde>Método R3</Verde> de Recuperação de Vendas.</Titulo>
        <p className="mt-5 text-lg leading-relaxed text-[#4B5563]">Três etapas para transformar oportunidades esquecidas em novas negociações.</p>
      </div>

      <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        {/* Linha do fluxo: vertical no celular, horizontal no computador */}
        <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-[#BBF7D0] md:bottom-auto md:left-[12%] md:right-[12%] md:top-[27px] md:h-px md:w-auto" />
        {ETAPAS.map(e => (
          <li key={e.sigla} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
            <span className={`${fonteTitulo} relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-[#15803D] text-lg text-white ring-8 ring-[#F8FAF9]`}>{e.sigla}</span>
            <div className="md:mt-6">
              <h3 className={`${fonteTitulo} text-xl uppercase tracking-[0.06em] text-[#111827]`}>{e.nome}</h3>
              <p className="mt-2 max-w-xs text-base leading-relaxed text-[#4B5563] md:mx-auto">{e.texto}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className={`${fonteTitulo} mt-16 text-center text-2xl tracking-[-0.02em] text-[#111827] sm:text-3xl`}>
        Quem abordar. O que mandar. <Verde>Como negociar.</Verde>
      </p>
      <div className="mt-10 flex justify-center">
        <BotaoCTA href={checkout} local="metodo" texto="QUERO APLICAR O MÉTODO R3" className="w-full sm:w-auto" />
      </div>
    </Secao>
  );
}

// ── 06 · Demonstração prática ────────────────────────────────────────────────────────────────

export function DemonstrationSection({ checkout }: { checkout: string }) {
  return (
    <Secao>
      <div className="mx-auto max-w-3xl text-center">
        <Etiqueta>Na prática</Etiqueta>
        <Titulo className="mt-4">Nunca mais fique sem saber o que mandar para <Verde>um cliente que desapareceu.</Verde></Titulo>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
        <figure className="min-w-0 text-center">
          <figcaption className="mb-5">
            <span className="text-sm font-semibold uppercase tracking-[0.14em] text-[#4B5563]">Abordagem tradicional</span>
          </figcaption>
          <CelularConversa mensagens={[{ de: "voce", texto: "Oi, conseguiu ver meu orçamento?", hora: "10:02" }]} />
          <p className="mx-auto mt-5 max-w-xs text-[15px] leading-relaxed text-[#4B5563]">Apenas solicita uma resposta. Fica fácil ignorar.</p>
        </figure>
        <figure className="min-w-0 text-center">
          <figcaption className="mb-5">
            <span className="text-sm font-semibold uppercase tracking-[0.14em] text-[#15803D]">Abordagem Método R3</span>
          </figcaption>
          <CelularConversa
            mensagens={[{ de: "voce", texto: "Olá, Carlos! Sobre o projeto que conversamos, o investimento ficou acima do que você planejava ou existe algum outro ponto que precisamos ajustar para avançar?", hora: "10:02" }]}
          />
          <p className="mx-auto mt-5 max-w-xs text-[15px] leading-relaxed text-[#111827]">Procura identificar o que está impedindo a compra.</p>
        </figure>
      </div>
      <p className="mt-6 text-center"><SeloIlustrativo /></p>

      <p className="mx-auto mt-10 max-w-2xl text-center text-lg leading-relaxed text-[#111827]">
        A primeira mensagem apenas solicita uma resposta. <strong className="font-semibold">A segunda procura identificar o que está impedindo a compra.</strong>
      </p>

      {/* Prévia das ferramentas */}
      <div className="mt-16 rounded-3xl bg-[#F8FAF9] p-6 sm:p-10">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-[#4B5563]">Prévia das ferramentas</p>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          <div className="min-w-0">
            <div className="flex h-36 flex-col justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#ECE5DD] p-3 shadow-[0_12px_30px_-16px_rgba(17,24,39,.35)]">
              <p className="self-end rounded-lg rounded-tr-none bg-[#DCF8C6] px-2 py-1 text-[9.5px] leading-snug text-[#111827]">Oi, Paulo! Lembrei de você…</p>
              <p className="self-end rounded-lg rounded-tr-none bg-[#DCF8C6] px-2 py-1 text-[9.5px] leading-snug text-[#111827]">Consegui uma condição para…</p>
            </div>
            <p className="mt-3 text-[15px] font-semibold text-[#111827]">Mensagens de recuperação</p>
          </div>
          <div className="min-w-0">
            <div className="h-36 overflow-hidden"><FolhaDoc titulo="Está caro" linhas={4} destaque="Entendo. Para eu te ajudar, comparado com o quê?" /></div>
            <p className="mt-3 text-[15px] font-semibold text-[#111827]">Respostas para objeções</p>
          </div>
          <div className="min-w-0">
            <div className="flex h-36 items-center"><Planilha /></div>
            <p className="mt-3 text-[15px] font-semibold text-[#111827]">Planilha de oportunidades</p>
          </div>
          <div className="min-w-0">
            <div className="h-36 overflow-hidden"><Checklist7Dias /></div>
            <p className="mt-3 text-[15px] font-semibold text-[#111827]">Plano de execução de 7 dias</p>
          </div>
        </div>
      </div>

      <p className={`${fonteTitulo} mt-14 text-center text-2xl tracking-[-0.02em] text-[#111827] sm:text-3xl`}>
        Selecione. Personalize. <Verde>Envie.</Verde>
      </p>
      <div className="mt-8 flex justify-center">
        <BotaoCTA href={checkout} local="demonstracao" texto="QUERO TER ACESSO AO MÉTODO" className="w-full sm:w-auto" />
      </div>
    </Secao>
  );
}

// ── Estudos de caso (oculto até existirem resultados reais) ──────────────────────────────────

const brl = (centavos: number) => (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: centavos % 100 ? 2 : 0 });

export function CaseStudySection() {
  if (ESTUDOS_DE_CASO.length === 0) return null;
  return (
    <Secao fundo="cinza">
      <div className="mx-auto max-w-3xl text-center">
        <Etiqueta>Resultados de quem aplicou</Etiqueta>
        <Titulo className="mt-4">O Método R3 <Verde>aplicado na prática.</Verde></Titulo>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {ESTUDOS_DE_CASO.map((c, i) => {
          const numeros: [string, string | undefined][] = [
            ["Clientes abordados", c.abordados?.toLocaleString("pt-BR")],
            ["Conversas retomadas", c.conversasRetomadas?.toLocaleString("pt-BR")],
            ["Negociações recuperadas", c.negociacoesRecuperadas?.toLocaleString("pt-BR")],
            ["Vendas realizadas", c.vendas?.toLocaleString("pt-BR")],
            ["Faturamento recuperado", c.faturamentoRecuperadoCentavos != null ? brl(c.faturamentoRecuperadoCentavos) : undefined],
          ];
          return (
            <article key={i} className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#15803D]">{c.segmento}</p>
              <p className="mt-2 text-[#111827] leading-relaxed">{c.resumo}</p>
              <dl className="mt-5 grid grid-cols-2 gap-4">
                {numeros.filter(([, v]) => v).map(([k, v]) => (
                  <div key={k}><dt className="text-xs text-[#4B5563]">{k}</dt><dd className={`${fonteTitulo} text-xl text-[#111827]`}>{v}</dd></div>
                ))}
              </dl>
              {c.prints && c.prints.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {c.prints.map(p => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" decoding="async" className="w-full rounded-lg border border-[#E5E7EB]" />)}
                </div>
              )}
            </article>
          );
        })}
      </div>
      <p className="mt-6 text-center text-sm text-[#4B5563]">Resultados individuais, com autorização. Os resultados variam conforme o negócio e a aplicação do método.</p>
    </Secao>
  );
}

// ── 07 · Entregáveis ─────────────────────────────────────────────────────────────────────────

function ImagemOuMockup({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-contain" /> : <>{children}</>;
}

const ENTREGAVEIS: { titulo: string; texto: string; img: string; mockup: ReactNode }[] = [
  {
    titulo: "Manual Venda Escondida", texto: "O passo a passo completo do Método R3.", img: IMAGENS.manual,
    mockup: <div className="w-[46%]"><CapaManual /></div>,
  },
  {
    titulo: "70 mensagens prontas para WhatsApp", texto: "Abordagens para diferentes situações comerciais.", img: IMAGENS.mensagens,
    mockup: (
      <div className="flex w-[78%] flex-col gap-1.5">
        {["Orçamento parado", "Cliente que sumiu", "Recompra"].map(t => (
          <p key={t} className="self-end rounded-lg rounded-tr-none bg-[#DCF8C6] px-2.5 py-1.5 text-[10px] text-[#111827] shadow-sm"><strong>{t}:</strong> Olá! Passando para…</p>
        ))}
      </div>
    ),
  },
  {
    titulo: "30 respostas para objeções", texto: "Estratégias para conduzir negociações difíceis.", img: IMAGENS.objecoes,
    mockup: (
      <div className="relative w-[52%]">
        <div className="absolute inset-0 translate-x-3 -rotate-6"><FolhaDoc titulo="Vou pensar" linhas={4} /></div>
        <div className="relative rotate-2"><FolhaDoc titulo="Está caro" linhas={4} destaque="Comparado com o quê? Me ajuda a entender." /></div>
      </div>
    ),
  },
  {
    titulo: "10 prompts de inteligência artificial", texto: "Personalização de mensagens e análise de negociações.", img: IMAGENS.prompts,
    mockup: <div className="w-[80%]"><JanelaPrompt /></div>,
  },
  {
    titulo: "5 campanhas de recuperação", texto: "Ações comerciais prontas para executar.", img: IMAGENS.campanhas,
    mockup: (
      <div className="grid w-[82%] grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map(n => (
          <div key={n} className="flex aspect-[3/4] flex-col justify-between rounded-md border border-[#E5E7EB] bg-white p-1.5 shadow-sm">
            <span className="text-[8px] font-bold text-[#15803D]">C{n}</span>
            <span className="space-y-0.5"><span className="block h-1 rounded-full bg-[#E5E7EB]" /><span className="block h-1 w-2/3 rounded-full bg-[#E5E7EB]" /></span>
          </div>
        ))}
      </div>
    ),
  },
  {
    titulo: "Operação de Recuperação em 7 Dias", texto: "Plano diário de implementação.", img: IMAGENS.plano7Dias,
    mockup: <div className="w-[72%]"><Checklist7Dias /></div>,
  },
];

export function DeliverablesSection({ checkout, semComplementares = false }: { checkout: string; semComplementares?: boolean }) {
  return (
    <Secao fundo="cinza">
      <div className="max-w-3xl">
        <Etiqueta>O que você recebe</Etiqueta>
        <Titulo className="mt-4">Sua operação de recuperação de vendas <Verde>está pronta.</Verde></Titulo>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {ENTREGAVEIS.map(e => (
          <article key={e.titulo} className="min-w-0">
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#EEF3F0]">
              <ImagemOuMockup src={e.img} alt={e.titulo}>{e.mockup}</ImagemOuMockup>
            </div>
            <h3 className={`${fonteTitulo} mt-5 text-xl leading-snug tracking-[-0.015em] text-[#111827]`}>{e.titulo}</h3>
            <p className="mt-1.5 text-base leading-relaxed text-[#4B5563]">{e.texto}</p>
          </article>
        ))}
      </div>

      {!semComplementares && (
      <div className="mt-14 border-t border-[#E5E7EB] pt-10">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#4B5563]">Materiais complementares</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {["Planilha Mapa do Dinheiro Escondido", "Arsenal de Objeções", "Checklist de execução de sete dias"].map(t => (
            <li key={t} className="flex items-center gap-3 text-lg font-medium text-[#111827]">
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#15803D] text-white"><Plus size={15} strokeWidth={3} /></span>{t}
            </li>
          ))}
        </ul>
      </div>
      )}
      <div className="mt-10 flex justify-center">
        <BotaoCTA href={checkout} local="entregaveis" texto="QUERO RECEBER TUDO ISSO" className="w-full sm:w-auto" />
      </div>
    </Secao>
  );
}

// ── 08 · Comparação de valor ─────────────────────────────────────────────────────────────────

export function ValueComparisonSection({ checkout, precoCentavos, preco }: { checkout: string; precoCentavos: number; preco: string }) {
  const vendas = [50000, 100000, 500000];
  return (
    <Secao>
      <div className="mx-auto max-w-3xl text-center">
        <Titulo>Quanto vale recuperar <Verde>uma única venda</Verde> que você já considerava perdida?</Titulo>
      </div>
      <div className="mx-auto mt-12 grid max-w-4xl divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {vendas.map(v => (
          <div key={v} className="px-4 py-8 text-center">
            <p className={`${fonteTitulo} text-4xl tracking-[-0.03em] text-[#15803D] tabular-nums sm:text-5xl`}>{brl(v)}</p>
            <p className="mt-2 text-[15px] text-[#4B5563]">{Math.floor(v / precoCentavos)}× o valor do {PRODUTO.nome}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-10 max-w-2xl space-y-4 text-center text-lg leading-relaxed text-[#111827]">
        <p>Dependendo do seu ticket médio e da sua margem, recuperar uma única venda pode compensar todo o investimento de {preco} no {PRODUTO.nome}.</p>
        <p className="font-semibold">Você não precisa recuperar todos os clientes. Precisa começar a aproveitar melhor as oportunidades que já possui.</p>
      </div>
      <div className="mt-10 flex justify-center">
        <BotaoCTA href={checkout} local="valor" texto="QUERO RECUPERAR MINHA PRIMEIRA VENDA" className="w-full sm:w-auto" />
      </div>
    </Secao>
  );
}

// ── 09 · Oferta ──────────────────────────────────────────────────────────────────────────────

const RESUMO_OFERTA = [
  "Manual Venda Escondida",
  "Método R3",
  "70 mensagens prontas",
  "30 respostas para objeções",
  "10 prompts de IA",
  "5 campanhas de recuperação",
  "Plano de execução de sete dias",
  "Planilha de oportunidades",
  "Arsenal de Objeções",
  "Checklist de execução",
];

export function OfferSection({ checkout, preco, precoDe, comoRecebe = false }: { checkout: string; preco: string; precoDe: string; comoRecebe?: boolean }) {
  return (
    <section id="oferta" className="relative overflow-hidden bg-[#0D1511] text-white">
      <div aria-hidden className="pointer-events-none absolute bottom-[-14rem] left-1/2 h-[30rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(74,222,128,.10),transparent)]" />
      <Container className="relative py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta escuro>Oferta</Etiqueta>
          <Titulo escuro className="mt-4">Comece hoje sua operação de <span className="text-[#4ADE80]">recuperação de vendas.</span></Titulo>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Composição do produto */}
          <div className="relative mx-auto w-full max-w-[460px]">
            {IMAGENS.ofertaProduto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={IMAGENS.ofertaProduto} alt="Venda Escondida: manual e materiais complementares" loading="lazy" decoding="async" className="aspect-square w-full object-contain" />
            ) : (
              <div className="relative aspect-[4/3] w-full sm:aspect-[1/0.95]">
                <div className="absolute left-0 top-[8%] hidden w-[44%] -rotate-6 sm:block"><Checklist7Dias /></div>
                <div className="absolute right-0 top-[2%] hidden w-[48%] rotate-6 sm:block"><Planilha /></div>
                <div className="absolute right-0 bottom-[4%] hidden w-[44%] rotate-3 sm:block"><JanelaPrompt /></div>
                <div className="absolute left-1/2 top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2 sm:w-[44%]"><CapaManual /></div>
              </div>
            )}
          </div>

          {/* Resumo e preço */}
          <div className="rounded-3xl border border-white/12 bg-white/[.04] p-6 sm:p-9">
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {RESUMO_OFERTA.map(t => (
                <li key={t} className="flex items-start gap-2.5 text-[15px] text-white">
                  <Check size={18} strokeWidth={2.5} className="mt-0.5 flex-shrink-0 text-[#4ADE80]" aria-hidden />{t}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/12 pt-8">
              <p className="text-base text-[#D1D5DB]">{precoDe ? <>De <s>{precoDe}</s> por apenas</> : "Pagamento único de"}</p>
              <p className={`${fonteTitulo} mt-1 text-6xl leading-none tracking-[-0.04em] text-white tabular-nums sm:text-7xl`}>{preco}</p>
              <p className="mt-3 text-base font-medium text-[#4ADE80]">{precoDe ? "Pagamento único, sem mensalidades. Preço válido até 23h59 de hoje." : "Sem mensalidades."}</p>
              <BotaoCTA href={checkout} local="oferta" texto={`SIM, QUERO POR ${preco}`} grande className="mt-7 w-full lg:px-5 lg:text-base" />
              <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-sm text-[#D1D5DB]">
                <Lock size={14} aria-hidden className="text-[#D1D5DB]" /> Compra segura <span aria-hidden>·</span> Acesso digital imediato <span aria-hidden>·</span> Garantia de 7 dias
              </p>
              {comoRecebe && (
                <ol className="mt-6 grid grid-cols-3 gap-2 border-t border-white/12 pt-5 text-center text-[13px] leading-snug text-[#D1D5DB]">
                  {["Faça a compra (Pix ou cartão)", "Receba o acesso por e-mail", "Comece o Dia 1 do plano"].map((t, i) => (
                    <li key={t}><span className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#4ADE80] text-sm font-bold text-[#0D1511]">{i + 1}</span>{t}</li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// ── 10 · Garantia ────────────────────────────────────────────────────────────────────────────

function SeloGarantia() {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="Garantia de 7 dias" className="h-24 w-24 flex-shrink-0 sm:h-28 sm:w-28">
      <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#15803D" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="47" fill="none" stroke="#15803D" strokeWidth="1" strokeDasharray="2 3" />
      <text x="60" y="74" textAnchor="middle" fontSize="36" fontWeight="800" fill="#15803D" fontFamily="var(--ve-titulo), sans-serif">7</text>
      <text x="60" y="91" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="2" fill="#111827" fontFamily="var(--ve-texto), sans-serif">DIAS</text>
      <text x="60" y="35" textAnchor="middle" fontSize="8.5" fontWeight="600" letterSpacing="1.5" fill="#4B5563" fontFamily="var(--ve-texto), sans-serif">GARANTIA</text>
    </svg>
  );
}

export function GuaranteeSection({ firme = false }: { firme?: boolean }) {
  return (
    <Secao>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
        <SeloGarantia />
        <div>
          <h2 className={`${fonteTitulo} text-2xl leading-snug tracking-[-0.02em] text-[#111827] sm:text-3xl`}>{firme ? "Garantia de 7 dias. O risco é todo nosso." : `Você tem 7 dias para conhecer o ${PRODUTO.nome}.`}</h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563] sm:text-lg">
            {firme
              ? `Acesse tudo, aplique o ${PRODUTO.mecanismo} e use as mensagens com os seus clientes. Se não gostar, por qualquer motivo, é só pedir dentro de 7 dias que devolvemos 100% do valor. Sem perguntas e sem burocracia.`
              : `Acesse o material, conheça o ${PRODUTO.mecanismo} e explore todas as ferramentas disponíveis. Se considerar que o produto não atende às suas expectativas, poderá solicitar o reembolso dentro do prazo de sete dias.`}
          </p>
        </div>
      </div>
    </Secao>
  );
}

// ── 11 · FAQ ─────────────────────────────────────────────────────────────────────────────────

export function FAQSection({ preco, extras = [] }: { preco: string; extras?: [string, string][] }) {
  const faq: [string, string][] = [
    ["Para quem é o Venda Escondida?", "Para empresários, vendedores, lojistas, corretores, autônomos e prestadores de serviços que já têm contatos comerciais no WhatsApp: orçamentos enviados, clientes que pediram preço, negociações paradas e clientes antigos."],
    ["Funciona para o meu segmento?", "O método serve para quem vende por conversa no WhatsApp, em qualquer segmento. As mensagens são modelos para você adaptar ao seu produto, ao seu ticket e ao seu jeito de falar. Ele parte dos contatos que você já tem: quanto mais oportunidades acumuladas, mais material para trabalhar."],
    ["Preciso ter experiência com vendas?", "Não. O manual mostra quem abordar, o que mandar e como responder às objeções mais comuns, com mensagens prontas para personalizar."],
    ["Preciso investir em anúncios?", "Não. O Método R3 trabalha com os contatos que você já tem. Nenhuma etapa exige anúncio pago."],
    ["Preciso contratar ferramentas de inteligência artificial?", "Não. Os 10 prompts são opcionais e funcionam em ferramentas que têm versão gratuita, como o ChatGPT. Todas as mensagens já vêm prontas, sem IA."],
    ["Em quanto tempo posso começar?", "Assim que receber o acesso. No primeiro dia do plano você já mapeia as oportunidades e escolhe por onde começar."],
    ["Vou conseguir vender em sete dias?", "Sete dias é o prazo do plano de execução, não uma garantia de vendas. O resultado depende de quantas oportunidades você tem, do seu produto, do preço e de como você aplica o método."],
    ["Como receberei o material?", "O acesso é enviado para o seu e-mail assim que o pagamento é confirmado (no cartão, na hora; no Pix, logo após o pagamento). Tudo é digital: você usa no celular ou no computador."],
    ["Existe mensalidade?", `Não. É um pagamento único de ${preco}.`],
    ["Como funciona a garantia?", "Você tem 7 dias a partir da compra para conhecer o material. Se não atender às suas expectativas, solicite o reembolso pelo suporte dentro desse prazo e o valor é devolvido integralmente."],
  ];
  return (
    <Secao fundo="cinza">
      <div className="mx-auto max-w-3xl">
        <Titulo className="text-center">Perguntas <Verde>frequentes</Verde></Titulo>
        <div className="mt-10 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {[...faq, ...extras].map(([q, r]) => (
            <details key={q} name="faq-ve" className="ve-faq group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[17px] font-semibold text-[#111827] hover:text-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:text-lg">
                {q}
                <span aria-hidden className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#D1D5DB] text-[#15803D] transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"><Plus size={16} /></span>
              </summary>
              <p className="pb-5 pr-12 text-base leading-relaxed text-[#4B5563]">{r}</p>
            </details>
          ))}
        </div>
      </div>
    </Secao>
  );
}

// ── 12 · CTA final ───────────────────────────────────────────────────────────────────────────

export function FinalCTASection({ checkout, preco, precoDe }: { checkout: string; preco: string; precoDe: string }) {
  return (
    <section id="cta-final" className="bg-white text-[#111827]">
      <Container className="py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Titulo>Antes de gastar dinheiro conquistando novos clientes, <Verde>aproveite aqueles que você já conquistou.</Verde></Titulo>
          <p className="mt-6 text-lg text-[#111827]">{precoDe && <><s className="text-[#4B5563]">{precoDe}</s>{" "}</>}<strong className="font-bold">{preco}</strong> <span className="text-[#4B5563]">· pagamento único</span></p>
          <div className="mt-6 flex justify-center">
            <BotaoCTA href={checkout} local="cta-final" texto="QUERO COMEÇAR AGORA" grande className="w-full sm:w-auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}

// ── Rodapé ───────────────────────────────────────────────────────────────────────────────────

export function Footer() {
  const ano = new Date().getFullYear();
  const links: [string, string][] = [];
  if (LEGAL.politicaPrivacidadeUrl) links.push(["Política de privacidade", LEGAL.politicaPrivacidadeUrl]);
  if (LEGAL.termosUsoUrl) links.push(["Termos de uso", LEGAL.termosUsoUrl]);
  if (LEGAL.suporteEmail) links.push([`Suporte: ${LEGAL.suporteEmail}`, `mailto:${LEGAL.suporteEmail}`]);
  if (LEGAL.suporteWhatsapp) links.push(["Suporte pelo WhatsApp", `https://wa.me/${LEGAL.suporteWhatsapp.replace(/\D/g, "")}`]);

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F8FAF9] text-[#4B5563]">
      <Container className="space-y-3 py-10 text-center text-sm">
        <p className={`${fonteTitulo} text-base text-[#111827]`}>{PRODUTO.nome}</p>
        {links.length > 0 && (
          <nav aria-label="Links legais e suporte" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {links.map(([t, h]) => <a key={t} href={h} className="font-medium text-[#111827] underline-offset-4 hover:underline">{t}</a>)}
          </nav>
        )}
        {LEGAL.responsavel && <p>Comercializado por {LEGAL.responsavel}</p>}
        <p>© {ano} {PRODUTO.nome}. Todos os direitos reservados.</p>
        <p className="mx-auto max-w-2xl text-xs leading-relaxed">
          Os resultados variam conforme o negócio, a quantidade de oportunidades e a aplicação do método. Os exemplos de conversa e a calculadora são ilustrativos e não representam promessa de faturamento. WhatsApp é marca da Meta Platforms, Inc.; este produto não é afiliado a ela.
        </p>
      </Container>
    </footer>
  );
}
