// Arsenal R3 (Venda Escondida): respostas para objeções comerciais. 6 objeções × 5 abordagens ×
// 4 estilos = 120 respostas prontas, todas cadastradas aqui (sem IA). Os textos são os enviados pela
// equipe, sem alteração. O objetivo de cada abordagem é o próprio título; o contexto de uso é a
// objeção dita pelo cliente.

export type ObjecaoId = "caro" | "mais-barato" | "pensar" | "sem-dinheiro" | "outra-pessoa" | "prioridade";
export type Estilo = "natural" | "direto" | "consultivo" | "amigavel";

export const ESTILOS: { id: Estilo; rotulo: string; descricao: string }[] = [
  { id: "natural", rotulo: "Natural", descricao: "Conversa do dia a dia, simples e espontânea." },
  { id: "direto", rotulo: "Direto", descricao: "Curto e objetivo, sem rodeios e sem pressionar." },
  { id: "consultivo", rotulo: "Consultivo", descricao: "Ajuda o cliente a avaliar e decidir com consciência." },
  { id: "amigavel", rotulo: "Amigável", descricao: "Acolhedor e leve, sem intimidade forçada." },
];

export type Objecao = {
  id: ObjecaoId;
  numero: number;
  titulo: string; // como o cliente fala
  icone: "badge-dollar-sign" | "scale" | "hourglass" | "wallet" | "users" | "list-ordered";
};

export const OBJECOES: Objecao[] = [
  { id: "caro", numero: 1, titulo: "Está muito caro", icone: "badge-dollar-sign" },
  { id: "mais-barato", numero: 2, titulo: "Encontrei mais barato", icone: "scale" },
  { id: "pensar", numero: 3, titulo: "Vou pensar", icone: "hourglass" },
  { id: "sem-dinheiro", numero: 4, titulo: "Não tenho dinheiro agora", icone: "wallet" },
  { id: "outra-pessoa", numero: 5, titulo: "Preciso falar com outra pessoa", icone: "users" },
  { id: "prioridade", numero: 6, titulo: "Não é minha prioridade agora", icone: "list-ordered" },
];

export type Abordagem = {
  id: string;
  numero: number;
  objecao: ObjecaoId;
  titulo: string;
  objetivo: string;
  contexto: string;
  respostas: Record<Estilo, string>;
};

const TITULO_OBJECAO = Object.fromEntries(OBJECOES.map(o => [o.id, o.titulo])) as Record<ObjecaoId, string>;

function a(numero: number, objecao: ObjecaoId, titulo: string, natural: string, direto: string, consultivo: string, amigavel: string): Abordagem {
  return {
    id: `abordagem-${String(numero).padStart(2, "0")}`,
    numero, objecao, titulo,
    objetivo: titulo,
    contexto: `Quando o cliente disser: “${TITULO_OBJECAO[objecao]}”.`,
    respostas: { natural, direto, consultivo, amigavel },
  };
}

export const ABORDAGENS: Abordagem[] = [
  // OBJEÇÃO 01 — Está muito caro
  a(1, "caro", "Identificar o motivo",
    "Me conta uma coisa: ficou acima do que você pretendia gastar ou encontrou mais barato?",
    "Ficou acima do seu orçamento ou encontrou um preço menor?",
    "O investimento ficou acima do planejado ou você está comparando com outra proposta?",
    "Entendo! Me fala o que pesou mais pra você. Quem sabe a gente encontra uma alternativa?"),
  a(2, "caro", "Identificar o valor percebido",
    "Além do preço, o que mais importa pra você nessa compra?",
    "O que você considera indispensável nessa compra?",
    "Quais benefícios você considera mais importantes para justificar esse investimento?",
    "Me conta o que você mais valoriza nessa compra. Quero te ajudar a escolher bem."),
  a(3, "caro", "Isolar a objeção",
    "Se a gente conseguir ajustar o valor, o restante está do jeito que você procura?",
    "Se resolvermos a questão do preço, faz sentido avançar?",
    "Além do investimento, existe algum outro ponto da proposta que precisamos avaliar?",
    "Se encontrarmos uma condição que funcione pra você, tem mais alguma coisa que precisamos resolver?"),
  a(4, "caro", "Encontrar uma alternativa",
    "Quanto você estava pensando em investir? Posso ver outras opções.",
    "Qual faixa de valor cabe no seu orçamento?",
    "Qual investimento você havia planejado? Podemos avaliar alternativas dentro dessa faixa.",
    "Vamos tentar encontrar algo que faça sentido pra você? Me fala quanto pretendia investir."),
  a(5, "caro", "Demonstrar valor",
    "Vamos olhar juntos o que está incluso nesse valor?",
    "Posso te mostrar o que está incluso na proposta?",
    "Podemos avaliar os benefícios e as características da solução para entender se o investimento faz sentido?",
    "Deixa eu te explicar direitinho o que está incluso. Assim você consegue avaliar melhor."),

  // OBJEÇÃO 02 — Encontrei mais barato
  a(6, "mais-barato", "Comparar propostas",
    "Entendi! O que está incluso nessa outra proposta?",
    "As duas propostas incluem as mesmas coisas?",
    "Podemos comparar as características, condições, prazos e garantias das duas propostas?",
    "Vamos olhar as duas opções juntos pra você conseguir escolher com segurança?"),
  a(7, "mais-barato", "Identificar a diferença",
    "E quanto ficou a diferença de uma proposta pra outra?",
    "Qual foi a diferença de preço?",
    "Você consegue me informar a diferença de investimento entre as propostas para avaliarmos as possibilidades?",
    "Me fala quanto ficou a diferença. Posso verificar se existe alguma alternativa pra você."),
  a(8, "mais-barato", "Entender os critérios de escolha",
    "Além do preço, o que você está levando em consideração?",
    "O preço é o único critério ou existem outros pontos importantes?",
    "Na sua decisão, qual peso você atribui ao preço, à qualidade, ao prazo e ao atendimento?",
    "Quero entender o que é mais importante pra você, além do valor, pra conseguir te ajudar melhor."),
  a(9, "mais-barato", "Identificar a preferência",
    "Tirando o preço, qual das opções você gostou mais?",
    "Se os valores fossem iguais, qual opção você escolheria?",
    "Desconsiderando a diferença de investimento, existe alguma proposta que atende melhor às suas necessidades?",
    "Me conta uma coisa: se não fosse a diferença de preço, qual das opções faria mais sentido pra você?"),
  a(10, "mais-barato", "Avaliar possibilidades comerciais",
    "Posso verificar se conseguimos ajustar alguma coisa na nossa proposta.",
    "Quer que eu verifique as condições disponíveis?",
    "Podemos revisar nossa proposta para identificar possíveis ajustes sem comprometer o que você precisa.",
    "Se você quiser, posso dar mais uma olhada nas condições e ver o que conseguimos fazer."),

  // OBJEÇÃO 03 — Vou pensar
  a(11, "pensar", "Identificar a dúvida",
    "Claro! Ficou alguma dúvida ou você só precisa de mais um tempo?",
    "O que falta pra você decidir?",
    "Existe algum ponto específico da proposta que você ainda precisa avaliar?",
    "Tranquilo! Se ficou alguma dúvida, me fala que eu te ajudo."),
  a(12, "pensar", "Identificar a insegurança",
    "Tem alguma coisa que ainda não te deixou seguro pra comprar?",
    "Qual ponto ainda está gerando dúvida?",
    "Existe alguma informação que você precisa para tomar essa decisão com mais segurança?",
    "Quero que você se sinta seguro com sua escolha. Tem alguma coisa que posso esclarecer?"),
  a(13, "pensar", "Isolar o impedimento",
    "A proposta ficou do jeito que você queria ou tem algo que precisamos ajustar?",
    "Existe algum ponto da proposta que não te atende?",
    "Considerando tudo que conversamos, existe algum requisito que ainda não foi atendido?",
    "Me fala se tem alguma coisa que você gostaria de mudar. Podemos avaliar juntos."),
  a(14, "pensar", "Facilitar a avaliação",
    "Quer que eu te mande um resumo pra você analisar com calma?",
    "Posso te enviar um resumo da proposta?",
    "Posso organizar os principais benefícios, valores e condições para facilitar sua análise?",
    "Vou te ajudar a deixar essa decisão mais simples. Quer que eu organize tudo num resumo?"),
  a(15, "pensar", "Combinar o próximo contato",
    "Beleza! Quando seria bom a gente conversar novamente?",
    "Qual dia podemos retomar?",
    "Qual seria um prazo adequado para você avaliar a proposta e retomarmos o contato?",
    "Sem problema! Me fala um dia que seja tranquilo pra gente conversar de novo."),

  // OBJEÇÃO 04 — Não tenho dinheiro agora
  a(16, "sem-dinheiro", "Identificar a limitação",
    "Entendi. O que pesa mais agora: o valor total, a entrada ou as parcelas?",
    "A dificuldade é a entrada, as parcelas ou o valor total?",
    "Qual aspecto financeiro está dificultando a compra neste momento?",
    "Entendo seu momento. Me conta qual parte do investimento está mais difícil pra você."),
  a(17, "sem-dinheiro", "Avaliar condições de pagamento",
    "Se tivesse uma forma de pagamento diferente, ajudaria?",
    "Uma condição de pagamento diferente resolveria?",
    "Uma condição de pagamento mais adequada ao seu planejamento tornaria a compra viável?",
    "Posso verificar se existe uma forma de pagamento que fique mais tranquila pra você?"),
  a(18, "sem-dinheiro", "Oferecer uma alternativa econômica",
    "Quer que eu veja uma opção mais em conta?",
    "Podemos avaliar uma opção mais econômica?",
    "Podemos buscar uma alternativa que atenda à sua necessidade principal dentro do orçamento disponível.",
    "Que tal a gente procurar uma opção que te atenda sem apertar seu orçamento?"),
  a(19, "sem-dinheiro", "Avaliar a compra por etapas",
    "E se começássemos só pelo que você mais precisa agora?",
    "Faz sentido dividir a compra em etapas?",
    "Podemos avaliar a viabilidade de atender primeiro às necessidades mais importantes e deixar as demais para outra etapa.",
    "Talvez dê pra começar pelo essencial e deixar o restante pra depois. Quer avaliar essa possibilidade?"),
  a(20, "sem-dinheiro", "Planejar a compra futura",
    "Você imagina que vai conseguir fazer essa compra mais pra frente?",
    "Quando seria um momento melhor pra retomar?",
    "Existe uma previsão de quando esse investimento poderá se encaixar no seu planejamento?",
    "Sem problema! Quando for um momento melhor pra você, podemos conversar novamente. Tem alguma previsão?"),

  // OBJEÇÃO 05 — Preciso falar com outra pessoa
  a(21, "outra-pessoa", "Antecipar dúvidas",
    "Claro! Tem alguma coisa que você acha que essa pessoa vai querer saber?",
    "Qual informação você precisa levar pra essa conversa?",
    "Quais informações seriam importantes para que vocês consigam avaliar a proposta juntos?",
    "Claro! Me fala se tem alguma informação que posso preparar pra facilitar a conversa de vocês."),
  a(22, "outra-pessoa", "Preparar um resumo",
    "Quer que eu te mande um resumo pra mostrar a essa pessoa?",
    "Posso preparar um resumo da proposta?",
    "Posso reunir os valores, condições e principais benefícios em um resumo para facilitar a decisão conjunta?",
    "Posso deixar tudo organizadinho pra vocês conversarem com calma. Ajudaria?"),
  a(23, "outra-pessoa", "Oferecer atendimento conjunto",
    "Se vocês quiserem, podemos conversar juntos e tirar as dúvidas.",
    "Podemos marcar uma conversa com vocês dois?",
    "Podemos agendar um atendimento conjunto para esclarecer os pontos relevantes da proposta.",
    "Se for melhor pra vocês, podemos conversar juntos num horário tranquilo."),
  a(24, "outra-pessoa", "Identificar a avaliação individual",
    "E você, o que achou da proposta até agora?",
    "Na sua opinião, a proposta atende ao que você procura?",
    "Considerando sua avaliação individual, existe algum ponto que ainda precisa ser ajustado?",
    "Antes de vocês conversarem, queria saber o que você achou. Tem alguma coisa que mudaria?"),
  a(25, "outra-pessoa", "Combinar o retorno",
    "Quando vocês conseguirem conversar, podemos retomar?",
    "Qual dia podemos conversar novamente?",
    "Quando vocês acreditam que conseguirão avaliar a proposta para combinarmos um retorno?",
    "Combinado! Me fala quando vocês pretendem conversar e a gente combina um retorno."),

  // OBJEÇÃO 06 — Não é minha prioridade agora
  a(26, "prioridade", "Entender o momento",
    "Você deixou de precisar disso ou só tem outras prioridades agora?",
    "A necessidade mudou ou a compra foi adiada?",
    "Essa necessidade deixou de existir ou existem outras demandas que precisam ser resolvidas primeiro?",
    "Entendo! Me conta se seus planos mudaram ou se é só uma questão de momento."),
  a(27, "prioridade", "Avaliar o impacto do adiamento",
    "Dá pra deixar isso pra depois sem te causar algum problema?",
    "Adiar essa compra gera alguma dificuldade pra você?",
    "Existe algum impacto relevante em postergar essa solução ou o adiamento é viável neste momento?",
    "Se deixar pra depois, fica tudo bem pra você? Quero entender pra não te recomendar algo desnecessário."),
  a(28, "prioridade", "Avaliar uma solução inicial",
    "E se a gente resolvesse só o que você precisa agora?",
    "Uma solução mais simples atenderia sua necessidade atual?",
    "Podemos avaliar uma alternativa inicial que contemple apenas os requisitos prioritários.",
    "Talvez exista uma opção mais simples pra esse momento. Quer que a gente veja juntos?"),
  a(29, "prioridade", "Facilitar o planejamento",
    "Quer que eu deixe as informações organizadas pra quando você precisar?",
    "Posso te enviar um resumo para uma compra futura?",
    "Podemos organizar as opções e condições atuais como referência para seu planejamento futuro.",
    "Posso deixar tudo preparado pra facilitar quando chegar o momento certo pra você."),
  a(30, "prioridade", "Programar um retorno",
    "Quando seria melhor a gente voltar a conversar sobre isso?",
    "Qual seria um bom momento para retomar?",
    "Existe uma data mais adequada para retomarmos essa necessidade, respeitando seu planejamento?",
    "Tudo bem! Me fala quando seria mais tranquilo pra gente conversar novamente."),
];

// Nome do cliente (opcional): abre a resposta com o nome — "Ana, me conta uma coisa: …"
export function comNome(texto: string, nome: string) {
  const n = nome.trim();
  if (!n) return texto;
  return `${n}, ${texto.charAt(0).toLowerCase()}${texto.slice(1)}`;
}
