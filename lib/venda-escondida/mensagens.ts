// Biblioteca de Mensagens R3 (Venda Escondida): dados centralizados. Para incluir uma mensagem,
// basta adicionar um registro em MENSAGENS — a interface lê tudo daqui. Os textos são os enviados
// pela equipe, sem alteração. Variáveis entre colchetes ([nome], [produto], [produto complementar])
// são detectadas automaticamente e viram campos no "Personalizar".

export type CategoriaId = "preco" | "orcamentos" | "pensar" | "adiaram" | "negociacoes" | "recompra";

export type Categoria = {
  id: CategoriaId;
  numero: number;
  titulo: string;
  descricao: string;
  icone: "badge-dollar-sign" | "file-text" | "hourglass" | "calendar-clock" | "unplug" | "repeat";
};

export type Mensagem = {
  id: string;
  categoria: CategoriaId;
  titulo: string;
  conteudo: string;
  tags: string[];
  dia: number; // dia recomendado da Operação R3 (7 dias)
};

export const CATEGORIAS: Categoria[] = [
  { id: "preco", numero: 1, titulo: "Clientes que perguntaram preço e sumiram", descricao: "Retome quem pediu valor e não respondeu mais.", icone: "badge-dollar-sign" },
  { id: "orcamentos", numero: 2, titulo: "Orçamentos sem resposta", descricao: "Descubra o que travou a proposta enviada.", icone: "file-text" },
  { id: "pensar", numero: 3, titulo: "Clientes que disseram que iriam pensar", descricao: "Ajude o cliente a decidir sem pressionar.", icone: "hourglass" },
  { id: "adiaram", numero: 4, titulo: "Clientes que adiaram a compra", descricao: "Volte no momento certo para quem deixou para depois.", icone: "calendar-clock" },
  { id: "negociacoes", numero: 5, titulo: "Negociações abandonadas", descricao: "Retome de onde a conversa parou.", icone: "unplug" },
  { id: "recompra", numero: 6, titulo: "Clientes antigos e oportunidades de recompra", descricao: "Gere novas vendas com quem já comprou.", icone: "repeat" },
];

// Dia da Operação R3 → categorias indicadas (?dia=N na URL). O dia 6 é o Arsenal de Objeções, em
// módulo separado.
export const DIA_CATEGORIAS: Record<number, CategoriaId[]> = {
  2: ["orcamentos"],
  3: ["preco"],
  4: ["pensar", "adiaram", "negociacoes"],
  5: ["recompra"],
  7: ["adiaram", "negociacoes"],
};

const DIA_POR_CATEGORIA: Record<CategoriaId, number> = { orcamentos: 2, preco: 3, pensar: 4, adiaram: 4, negociacoes: 4, recompra: 5 };

function m(categoria: CategoriaId, n: number, titulo: string, conteudo: string, tags: string[]): Mensagem {
  return { id: `${categoria}-${n}`, categoria, titulo, conteudo, tags, dia: DIA_POR_CATEGORIA[categoria] };
}

export const MENSAGENS: Mensagem[] = [
  // 01 — Clientes que perguntaram preço e sumiram
  m("preco", 1, "Retomada natural", "Olá, [nome]! Tudo bem? Lembrei da nossa conversa sobre [produto]. Você chegou a encontrar o que estava procurando ou ainda posso te ajudar?", ["retomada", "preço"]),
  m("preco", 2, "Identificação da necessidade", "Oi, [nome]! Sobre o [produto] que você consultou, ficou alguma dúvida ou existe alguma característica específica que você está procurando?", ["necessidade", "dúvida"]),
  m("preco", 3, "Investigação do preço", "Olá, [nome]! Queria entender se o valor que te passei estava dentro do que você pretendia investir ou se faz sentido avaliarmos outras opções.", ["preço", "valor", "investimento"]),
  m("preco", 4, "Apresentação de alternativas", "Oi, [nome]! Posso te apresentar outras opções de [produto] que talvez se encaixem melhor no que você está buscando. Faz sentido para você?", ["alternativas", "opções"]),
  m("preco", 5, "Retomada objetiva", "Olá, [nome]! Você ainda está procurando [produto] ou já resolveu essa necessidade? Assim consigo direcionar melhor meu atendimento.", ["retomada", "objetiva"]),

  // 02 — Orçamentos sem resposta
  m("orcamentos", 1, "Diagnóstico da objeção", "Olá, [nome]! Sobre o orçamento que te enviei, o investimento ficou acima do que você planejava ou existe algum outro ponto que precisamos ajustar para avançar?", ["orçamento", "objeção", "preço"]),
  m("orcamentos", 2, "Ajuste da proposta", "Oi, [nome]! Podemos revisar a proposta juntos para verificar se existe alguma forma de adequá-la melhor à sua necessidade?", ["proposta", "ajuste"]),
  m("orcamentos", 3, "Facilidade de pagamento", "Olá, [nome]! Em relação ao orçamento, uma condição de pagamento diferente ajudaria na sua decisão? Posso verificar as possibilidades disponíveis.", ["pagamento", "parcelamento", "condição"]),
  m("orcamentos", 4, "Esclarecimento de dúvidas", "Oi, [nome]! Ficou alguma dúvida sobre o que está incluso na proposta? Posso te explicar os detalhes para facilitar sua avaliação.", ["dúvida", "proposta"]),
  m("orcamentos", 5, "Definição do próximo passo", "Olá, [nome]! Gostaria de entender se ainda faz sentido avançarmos com seu orçamento ou se seus planos mudaram desde nossa última conversa.", ["próximo passo", "orçamento"]),

  // 03 — Clientes que disseram que iriam pensar
  m("pensar", 1, "Identificação da dúvida", "Olá, [nome]! Quando conversamos, você comentou que precisava pensar um pouco. Ficou algum ponto específico que gostaria de avaliar melhor?", ["vou pensar", "dúvida"]),
  m("pensar", 2, "Apoio na decisão", "Oi, [nome]! Sei que essa decisão precisa ser bem avaliada. Existe alguma informação que eu possa te passar para ajudar na sua escolha?", ["decisão", "apoio"]),
  m("pensar", 3, "Identificação da prioridade", "Olá, [nome]! Para tomar sua decisão, o que pesa mais hoje: o investimento, as condições de pagamento ou alguma característica do produto?", ["prioridade", "decisão"]),
  m("pensar", 4, "Comparação de opções", "Oi, [nome]! Se você estiver comparando algumas opções, posso te ajudar a entender as diferenças e encontrar a que melhor atende à sua necessidade.", ["comparação", "concorrência"]),
  m("pensar", 5, "Avanço da negociação", "Olá, [nome]! O que precisaria estar resolvido para você se sentir confortável em avançar com a compra?", ["avanço", "fechamento"]),

  // 04 — Clientes que adiaram a compra
  m("adiaram", 1, "Retomada no momento certo", "Olá, [nome]! Na nossa última conversa, você comentou que deixaria a compra para outro momento. Agora seria uma boa hora para retomarmos?", ["adiou", "retomada"]),
  m("adiaram", 2, "Atualização da necessidade", "Oi, [nome]! Você ainda tem planos de adquirir [produto] ou essa necessidade mudou nos últimos dias?", ["necessidade", "atualização"]),
  m("adiaram", 3, "Planejamento da compra", "Olá, [nome]! Você já tem uma previsão de quando pretende realizar essa compra? Posso te ajudar a organizar as opções com antecedência.", ["planejamento", "prazo"]),
  m("adiaram", 4, "Nova possibilidade", "Oi, [nome]! Podemos avaliar uma alternativa que se encaixe melhor no seu momento atual, caso ainda tenha interesse em [produto].", ["alternativa", "momento"]),
  m("adiaram", 5, "Agendamento de retorno", "Olá, [nome]! Entendo que talvez ainda não seja o momento ideal. Prefere que eu retome nosso contato em alguma data específica?", ["agendamento", "retorno", "follow-up"]),

  // 05 — Negociações abandonadas
  m("negociacoes", 1, "Identificação do impedimento", "Olá, [nome]! Estávamos avançando bem na negociação sobre [produto]. Aconteceu alguma coisa que impediu a gente de concluir?", ["impedimento", "negociação"]),
  m("negociacoes", 2, "Resolução da pendência", "Oi, [nome]! Gostaria de entender o que ficou pendente na nossa negociação para verificar se consigo resolver isso com você.", ["pendência", "negociação"]),
  m("negociacoes", 3, "Revisão das condições", "Olá, [nome]! Se ainda tiver interesse, podemos revisar as condições da nossa última negociação e avaliar o que é possível ajustar.", ["condições", "ajuste"]),
  m("negociacoes", 4, "Retomada do fechamento", "Oi, [nome]! Nossa negociação ficou em aberto. Ainda faz sentido retomarmos de onde paramos?", ["fechamento", "retomada"]),
  m("negociacoes", 5, "Encerramento respeitoso", "Olá, [nome]! Estou organizando meus atendimentos e gostaria de confirmar se ainda existe interesse em [produto]. Caso seus planos tenham mudado, sem problemas. Fico à disposição.", ["encerramento", "follow-up"]),

  // 06 — Clientes antigos e oportunidades de recompra
  m("recompra", 1, "Reativação de relacionamento", "Olá, [nome]! Tudo bem? Faz algum tempo desde sua última compra. Como estão as coisas por aí? Está precisando de algo em que eu possa ajudar?", ["reativação", "relacionamento"]),
  m("recompra", 2, "Acompanhamento pós-venda", "Oi, [nome]! Gostaria de saber como está sendo sua experiência com [produto]. Está tudo certo ou existe alguma nova necessidade em que posso ajudar?", ["pós-venda", "experiência"]),
  m("recompra", 3, "Venda complementar", "Olá, [nome]! Lembrei da sua última compra e pensei em uma opção de [produto complementar] que pode fazer sentido para você. Posso te apresentar?", ["complementar", "cross-sell"]),
  m("recompra", 4, "Reposição de produto", "Oi, [nome]! Estou entrando em contato para saber se você já está precisando repor [produto] ou se ainda tem quantidade suficiente.", ["reposição", "recompra"]),
  m("recompra", 5, "Apresentação de novidades", "Olá, [nome]! Temos algumas novidades relacionadas ao que você costuma comprar. Gostaria que eu te apresentasse as opções?", ["novidades", "lançamento"]),
];

// Variáveis de personalização (na ordem em que aparecem no formulário)
export const VARIAVEIS = [
  { chave: "nome", rotulo: "Nome do cliente", exemplo: "Ana" },
  { chave: "produto", rotulo: "Produto ou serviço", exemplo: "o pacote completo" },
  { chave: "produto complementar", rotulo: "Produto complementar", exemplo: "a manutenção anual" },
] as const;

export function variaveisDa(texto: string) {
  return VARIAVEIS.filter(v => texto.includes(`[${v.chave}]`));
}

export function preencher(texto: string, valores: Record<string, string>) {
  return texto.replace(/\[(nome|produto complementar|produto)\]/g, (todo, chave: string) => valores[chave]?.trim() || todo);
}

// Busca sem acento e sem diferenciar maiúsculas
export function normalizar(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Telefone para o wa.me: só dígitos, com DDI. Número brasileiro sem DDI (10 ou 11 dígitos) ganha o
// 55. Devolve null se não parecer um telefone válido.
export function telefoneWhatsapp(entrada: string): string | null {
  const comDdi = /^\s*(\+|00)/.test(entrada); // "+1 415…" ou "0055…": o código do país já veio
  let d = entrada.replace(/\D/g, "");
  if (!d) return null;
  if (d.startsWith("00")) d = d.slice(2);
  if (!comDdi && (d.length === 10 || d.length === 11)) d = `55${d}`;
  if (d.startsWith("55") && !(d.length === 12 || d.length === 13)) return null;
  if (d.length < 10 || d.length > 15) return null;
  return d;
}

export function linkWhatsapp(texto: string, telefone?: string | null) {
  const q = `text=${encodeURIComponent(texto)}`;
  return telefone ? `https://wa.me/${telefone}?${q}` : `https://wa.me/?${q}`;
}
