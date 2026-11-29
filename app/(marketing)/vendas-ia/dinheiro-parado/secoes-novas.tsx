import { Check, Coffee, Megaphone, MessageCircleX, Pizza, ShieldOff, UserX, X } from "lucide-react";
import { FolhaDoc, Planilha } from "../venda-escondida/Mockups";
import { BotaoCTA, Container, Etiqueta, Secao, Titulo, Verde, fonteTitulo } from "../venda-escondida/secoes";

// Seções exclusivas da 2ª landing do Venda Escondida (/vendas-ia/dinheiro-parado). As demais são
// reaproveitadas da landing original (../venda-escondida/secoes.tsx).

// Faixa de números logo abaixo da primeira dobra, no fundo escuro. Só números reais e
// comprováveis: troque aqui quando houver dados de resultado (com a origem na legenda).
const NUMEROS: [string, string][] = [
  ["70", "Mensagens prontas para WhatsApp"],
  ["30", "Respostas para objeções"],
  ["7 dias", "De plano de execução"],
  ["R$ 0", "A mais em anúncios"],
];

export function NumerosFaixa() {
  return (
    <section aria-label="O que vem no Venda Escondida" className="border-t border-white/10 bg-[#0D1511] text-white">
      <Container className="grid grid-cols-2 gap-x-4 gap-y-8 py-10 sm:py-12 md:grid-cols-4">
        {NUMEROS.map(([n, t]) => (
          <div key={t} className="px-2 text-center">
            <p className={`${fonteTitulo} text-[2rem] leading-none tracking-[-0.03em] text-[#4ADE80] sm:text-5xl`}>{n}</p>
            <p className="mt-3 text-sm leading-snug text-white sm:text-base">{t}</p>
          </div>
        ))}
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

// "O que é uma venda escondida" + mensagens que não parecem cobrança
export function OQueESection() {
  const naoE = [
    { Icone: MessageCircleX, t: "Não é cobrar retorno", d: "Nada de “e aí, conseguiu ver?” toda semana." },
    { Icone: UserX, t: "Não é insistir", d: "Ninguém recebe dez mensagens até bloquear você." },
    { Icone: ShieldOff, t: "Não é dar desconto", d: "Baixar o preço é a última carta, não a primeira." },
  ];
  return (
    <Secao fundo="cinza">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <Etiqueta>O que é uma venda escondida</Etiqueta>
          <Titulo className="mt-4">Mensagens que <Verde>não parecem cobrança.</Verde></Titulo>
          <p className="mt-5 text-lg leading-relaxed text-[#111827]">
            Uma venda escondida é uma negociação que parou no meio do caminho. Recuperá-la é <strong className="font-semibold">retomar a conversa pelo motivo certo</strong>: descobrir o que travou a compra e ajudar o cliente a decidir.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-[#4B5563]">O cliente sente que você está ajudando, não pressionando.</p>
        </div>
        <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {naoE.map(({ Icone, t, d }) => (
            <li key={t} className="flex gap-4 py-5">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white text-[#B91C1C] ring-1 ring-[#E5E7EB]"><Icone size={18} aria-hidden /></span>
              <div>
                <p className="text-lg font-semibold text-[#111827]">{t}</p>
                <p className="mt-0.5 text-base text-[#4B5563]">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Secao>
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

