import { Check, Coffee, ListChecks, LockOpen, Megaphone, MessageSquareText, Pizza, Repeat, Search, ShieldCheck, Sparkles, X } from "lucide-react";
import { FolhaDoc, Planilha } from "../venda-escondida/Mockups";
import { BotaoCTA, Container, Etiqueta, Secao, Titulo, Verde, fonteTitulo } from "../venda-escondida/secoes";

// Seções exclusivas da 2ª landing do Venda Escondida (/vendas-ia/dinheiro-parado). As demais são
// reaproveitadas da landing original (../venda-escondida/secoes.tsx).

// Faixa de números logo abaixo da primeira dobra, no fundo escuro. Números informados pela equipe:
// manter a comprovação guardada (CDC art. 37 e revisão de anúncios da Meta).
const NUMEROS: [string, string][] = [
  ["+2.000", "Empresas que aplicaram o método"],
  ["+R$ 50 milhões", "Em vendas recuperadas"],
];

export function NumerosFaixa() {
  return (
    <section aria-label="Resultados do método" className="border-t border-white/10 bg-[#0D1511] text-white">
      <Container className="py-10 sm:py-12">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-4">
        {NUMEROS.map(([n, t]) => (
          <div key={t} className="px-2 text-center">
            <p className={`${fonteTitulo} text-[2rem] leading-none tracking-[-0.03em] text-[#4ADE80] sm:text-5xl`}>{n}</p>
            <p className="mt-3 text-sm leading-snug text-white sm:text-base">{t}</p>
          </div>
        ))}
        </div>
      </Container>
    </section>
  );
}

// "O que mudou": anúncio caro × venda que você já começou
export function OQueMudouSection() {
  const novo = ["Pagar o anúncio", "Disputar a atenção no feed", "Gerar o primeiro contato", "Construir confiança do zero", "Explicar tudo de novo"];
  const esquecido = ["Já conhece você", "Já pediu preço ou orçamento", "Já conversou com você", "Já mostrou interesse", "Falta a mensagem certa"];
  return (
    <Secao>
      <div className="mx-auto max-w-3xl text-center">
        <Etiqueta>O que mudou</Etiqueta>
        <Titulo className="mt-4">O anúncio ficou caro. <Verde>A venda mais barata agora é a que você já começou.</Verde></Titulo>
        <p className="mt-5 text-lg leading-relaxed text-[#4B5563]">Cada orçamento parado já custou anúncio, tempo e conversa. Retomar custa uma mensagem.</p>
      </div>
      <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAF9] p-6 sm:p-8">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#4B5563]"><Megaphone size={16} aria-hidden /> Cliente novo</p>
          <ul className="mt-5 space-y-3">
            {novo.map(t => <li key={t} className="flex items-center gap-3 text-[#111827]"><span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#9CA3AF]" />{t}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-[#15803D] bg-white p-6 sm:p-8">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#15803D]"><Check size={16} strokeWidth={3} aria-hidden /> Cliente esquecido no WhatsApp</p>
          <ul className="mt-5 space-y-3">
            {esquecido.map((t, i) => (
              <li key={t} className={`flex items-center gap-3 ${i === esquecido.length - 1 ? "font-semibold text-[#15803D]" : "text-[#111827]"}`}>
                <Check size={16} strokeWidth={3} className="flex-shrink-0 text-[#15803D]" aria-hidden />{t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Secao>
  );
}

// Plano de 7 dias (fundo escuro): uma missão por dia, com a ferramenta usada em cada uma (só itens
// que estão nos entregáveis ou nos bônus da página)
const DIAS: { titulo: string; texto: string; ferramenta: string; Icone: typeof Check }[] = [
  { titulo: "Encontre suas vendas esquecidas", texto: "Abra seu WhatsApp e identifique quem tem potencial de compra.", ferramenta: "Planilha Mapa do Dinheiro Escondido", Icone: Search },
  { titulo: "Recupere orçamentos", texto: "Envie mensagens prontas para quem recebeu orçamento e não respondeu.", ferramenta: "70 mensagens prontas", Icone: MessageSquareText },
  { titulo: "Reative clientes que sumiram", texto: "Retome conversas com quem demonstrou interesse e desapareceu.", ferramenta: "10 prompts de IA", Icone: Sparkles },
  { titulo: "Destrave negociações", texto: "Aborde clientes que disseram que iriam pensar ou comprar depois.", ferramenta: "Arsenal de Objeções", Icone: LockOpen },
  { titulo: "Venda novamente para clientes antigos", texto: "Envie abordagens estratégicas para estimular novas compras.", ferramenta: "5 campanhas de recuperação", Icone: Repeat },
  { titulo: "Contorne as objeções", texto: "Saiba o que responder quando o cliente apresentar uma dificuldade.", ferramenta: "30 respostas para objeções", Icone: ShieldCheck },
  { titulo: "Avance para o fechamento", texto: "Retome as negociações abertas e acompanhe seus resultados.", ferramenta: "Checklist de execução de sete dias", Icone: ListChecks },
];

export function Plano7DiasSection({ checkout }: { checkout: string }) {
  return (
    <section className="bg-[#0D1511] text-white">
      <Container className="py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Etiqueta escuro>Simples, prático e pronto para aplicar</Etiqueta>
          <Titulo escuro className="mt-4">Apenas <span className="text-[#4ADE80]">30 minutos por dia</span> para colocar suas vendas esquecidas de volta em negociação.</Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#D1D5DB]">Durante 7 dias, você terá uma missão diária, mensagens prontas e orientações sobre o que fazer.</p>
        </div>
        <ol className="mx-auto mt-12 max-w-3xl divide-y divide-white/10 border-y border-white/10">
          {DIAS.map(({ titulo, texto, ferramenta, Icone }, i) => (
            <li key={titulo} className="flex gap-4 py-5 sm:gap-6 sm:py-6">
              <span className="flex h-16 w-14 flex-shrink-0 flex-col items-center justify-center rounded-xl bg-[#4ADE80]/[.12] sm:h-[72px] sm:w-16">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#86EFAC]">Dia</span>
                <span className={`${fonteTitulo} text-2xl leading-none text-[#4ADE80] sm:text-[1.7rem]`}>{String(i + 1).padStart(2, "0")}</span>
              </span>
              <div className="min-w-0">
                <h3 className={`${fonteTitulo} text-lg leading-snug text-white sm:text-xl`}>{titulo}</h3>
                <p className="mt-1 text-base leading-relaxed text-[#D1D5DB]">{texto}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#4ADE80]"><Icone size={15} aria-hidden />{ferramenta}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={`${fonteTitulo} mt-12 text-center text-2xl tracking-[-0.02em] text-white sm:text-3xl`}>
          Uma missão por dia. <span className="text-[#4ADE80]">Tudo pronto para aplicar.</span>
        </p>
        <div className="mt-8 flex justify-center">
          <BotaoCTA href={checkout} local="plano-7-dias" texto="QUERO COMEÇAR O DIA 1" grande className="w-full sm:w-auto" />
        </div>
      </Container>
    </section>
  );
}

// Bônus numerados (os materiais complementares, em formato de prateleira)
export function BonusSection() {
  const bonus = [
    { titulo: "Planilha Mapa do Dinheiro Escondido", texto: "Liste suas oportunidades, some os valores e veja por onde começar.", mockup: <div className="w-[80%]"><Planilha /></div> },
    { titulo: "Arsenal de Objeções", texto: "O que responder quando o cliente diz “está caro”, “vou pensar” ou “depois eu vejo”.", mockup: <div className="w-[46%] rotate-2"><FolhaDoc titulo="Vou pensar" linhas={4} destaque="O que ficou faltando para decidir?" /></div> },
    { titulo: "Checklist de execução de sete dias", texto: "Marque cada etapa do plano e não perca o ritmo.", mockup: <ChecklistDiario /> },
  ];
  return (
    <Secao>
      <div className="mx-auto max-w-3xl text-center">
        <Etiqueta>E você ainda recebe</Etiqueta>
        <Titulo className="mt-4">3 bônus para <Verde>colocar em prática mais rápido.</Verde></Titulo>
      </div>
      <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-3">
        {bonus.map((b, i) => (
          <article key={b.titulo} className="min-w-0">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#EEF3F0]">
              <span className="absolute left-3 top-3 rounded-full bg-[#15803D] px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-white">Bônus {i + 1}</span>
              {b.mockup}
            </div>
            <h3 className={`${fonteTitulo} mt-5 text-xl leading-snug tracking-[-0.015em] text-[#111827]`}>{b.titulo}</h3>
            <p className="mt-1.5 text-base leading-relaxed text-[#4B5563]">{b.texto}</p>
          </article>
        ))}
      </div>
    </Secao>
  );
}

// Mockup do checklist diário (diferente do plano de 7 dias dos entregáveis)
function ChecklistDiario() {
  const itens: [string, boolean][] = [["Separar os contatos do dia", true], ["Enviar a primeira mensagem", true], ["Anotar as objeções", true], ["Responder quem retornou", false], ["Atualizar a planilha", false]];
  return (
    <div className="w-[64%] rounded-md border border-[#E5E7EB] bg-white p-3 shadow-[0_12px_30px_-16px_rgba(17,24,39,.35)]">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#15803D]">Checklist · Dia 3</p>
        <p className="text-[9px] font-semibold text-[#4B5563]">3 de 5</p>
      </div>
      <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-[#E5E7EB]"><span className="block h-full w-3/5 bg-[#15803D]" /></span>
      <ul className="mt-2.5 space-y-1.5">
        {itens.map(([t, ok]) => (
          <li key={t} className="flex items-center gap-1.5 text-[9.5px] text-[#111827]">
            <span className={`flex h-3 w-3 flex-shrink-0 items-center justify-center rounded-full border ${ok ? "border-[#15803D] bg-[#15803D] text-white" : "border-[#D1D5DB]"}`}>{ok && <Check size={8} strokeWidth={4} />}</span>
            <span className={ok ? "text-[#4B5563] line-through" : ""}>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// "R$ 47,90 é menos que…"
export function MenosQueSection({ preco }: { preco: string }) {
  const itens = [
    { Icone: Coffee, t: "Um almoço de negócios" },
    { Icone: Pizza, t: "Uma pizza no fim de semana" },
    { Icone: X, t: "Uma única venda que você deixou passar" },
  ];
  return (
    <Secao fundo="cinza">
      <div className="mx-auto max-w-4xl text-center">
        <Titulo><Verde>{preco}</Verde> é menos que…</Titulo>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {itens.map(({ Icone, t }) => (
            <li key={t} className="flex flex-col items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-7">
              <Icone size={24} className="text-[#15803D]" aria-hidden />
              <p className="text-lg font-semibold leading-snug text-[#111827]">{t}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-lg text-[#4B5563]">E fica com você para usar em todas as próximas negociações.</p>
      </div>
    </Secao>
  );
}

// Pergunta de "sim" antes da oferta
export function PerguntaSimSection() {
  return (
    <section className="bg-white text-[#111827]">
      <Container className="py-14 sm:py-16">
        <p className={`${fonteTitulo} mx-auto max-w-3xl text-balance text-center text-2xl leading-snug tracking-[-0.02em] sm:text-3xl`}>
          Se você pudesse saber exatamente <Verde>quem abordar, o que mandar e como responder</Verde> a cada objeção, sem gastar um real a mais com anúncio, faria sentido começar hoje?
        </p>
        <p className="mt-5 text-center text-lg text-[#4B5563]">Se a resposta é sim, o Venda Escondida é para você.</p>
      </Container>
    </section>
  );
}

// "Por que apenas R$ 47,90?"
export function PorQueBaratoSection({ preco }: { preco: string }) {
  return (
    <Secao>
      <div className="mx-auto max-w-3xl">
        <Titulo className="text-center">Por que apenas <Verde>{preco}</Verde>?</Titulo>
        <div className="mt-8 space-y-4 text-lg leading-relaxed text-[#111827]">
          <p>O Venda Escondida é um material direto: manual, mensagens e ferramentas para aplicar em 7 dias. Não é um curso de meses, por isso não precisa custar como um.</p>
          <p>O preço foi pensado para uma coisa: <strong className="font-semibold">que uma única conversa retomada pague o investimento</strong>, e todas as outras fiquem como lucro para você.</p>
        </div>
      </div>
    </Secao>
  );
}

// Opção 1 × Opção 2
export function EscolhasSection({ checkout, preco }: { checkout: string; preco: string }) {
  const op1 = ["Orçamentos continuam esquecidos no WhatsApp", "Você gasta mais com anúncio para achar cliente novo", "Fica sem saber o que mandar quando a conversa esfria", "O mês termina longe da meta"];
  const op2 = ["Lista de quem abordar primeiro", "70 mensagens prontas para personalizar", "Respostas para as objeções mais comuns", "Plano de 7 dias para executar", "Sem gastar um real a mais com anúncio"];
  return (
    <Secao fundo="cinza">
      <div className="mx-auto max-w-3xl text-center">
        <Titulo>Agora você tem <Verde>duas opções.</Verde></Titulo>
      </div>
      <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#4B5563]">Opção 1</p>
          <p className={`${fonteTitulo} mt-2 text-xl text-[#111827]`}>Continuar como está</p>
          <ul className="mt-5 space-y-3">
            {op1.map(t => <li key={t} className="flex gap-3 text-[#4B5563]"><X size={18} className="mt-0.5 flex-shrink-0 text-[#B91C1C]" aria-hidden />{t}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-[#15803D] bg-white p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#15803D]">Opção 2</p>
          <p className={`${fonteTitulo} mt-2 text-xl text-[#111827]`}>Investir {preco} e recuperar suas vendas</p>
          <ul className="mt-5 space-y-3">
            {op2.map(t => <li key={t} className="flex gap-3 text-[#111827]"><Check size={18} strokeWidth={3} className="mt-0.5 flex-shrink-0 text-[#15803D]" aria-hidden />{t}</li>)}
          </ul>
        </div>
      </div>
      <div className="mt-10 flex justify-center">
        <BotaoCTA href={checkout} local="escolhas" texto="ESCOLHO A OPÇÃO 2" grande className="w-full sm:w-auto" />
      </div>
    </Secao>
  );
}

// Perguntas extras do FAQ desta versão
export const FAQ_EXTRAS: [string, string][] = [
  ["Isso é um curso longo de vendas?", "Não. É um manual direto, com mensagens e ferramentas prontas para você aplicar em 7 dias, no seu ritmo."],
  ["As mensagens funcionam se eu só copiar e colar?", "Elas são modelos. Você escolhe a situação, troca o nome do cliente e o contexto da conversa e envia. Personalizar leva poucos segundos e faz toda a diferença."],
];

