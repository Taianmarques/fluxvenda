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
  m("preco", 6, "Entendimento da expectativa", "Oi, [nome]! Quando você procurou por [produto], tinha alguma faixa de preço em mente? Posso verificar quais opções temos dentro do seu orçamento.", ["expectativa", "faixa de preço", "orçamento"]),
  m("preco", 7, "Escolha entre alternativas", "Olá, [nome]! Sobre o [produto] que você estava procurando, prefere uma opção mais econômica ou uma que ofereça mais benefícios? Posso te ajudar a encontrar a melhor alternativa.", ["alternativas", "econômica", "benefícios"]),
  m("preco", 8, "Disponibilidade para ajudar", "Oi, [nome]! Passando para saber se você conseguiu resolver sua necessidade de [produto]. Se ainda estiver procurando, posso facilitar essa pesquisa para você.", ["ajuda", "necessidade"]),
  m("preco", 9, "Identificação do momento de compra", "Olá, [nome]! Quando você consultou o valor de [produto], estava planejando comprar naquele momento ou pesquisando para uma compra futura?", ["momento", "prazo", "pesquisa"]),
  m("preco", 10, "Reabertura com benefício", "Oi, [nome]! Além do preço, existe algum benefício ou condição que faria diferença na sua escolha de [produto]? Quero entender melhor para te apresentar uma opção adequada.", ["benefício", "condição", "preço"]),

  // 02 — Orçamentos sem resposta
  m("orcamentos", 1, "Diagnóstico da objeção", "Olá, [nome]! Sobre o orçamento que te enviei, o investimento ficou acima do que você planejava ou existe algum outro ponto que precisamos ajustar para avançar?", ["orçamento", "objeção", "preço"]),
  m("orcamentos", 2, "Ajuste da proposta", "Oi, [nome]! Podemos revisar a proposta juntos para verificar se existe alguma forma de adequá-la melhor à sua necessidade?", ["proposta", "ajuste"]),
  m("orcamentos", 3, "Facilidade de pagamento", "Olá, [nome]! Em relação ao orçamento, uma condição de pagamento diferente ajudaria na sua decisão? Posso verificar as possibilidades disponíveis.", ["pagamento", "parcelamento", "condição"]),
  m("orcamentos", 4, "Esclarecimento de dúvidas", "Oi, [nome]! Ficou alguma dúvida sobre o que está incluso na proposta? Posso te explicar os detalhes para facilitar sua avaliação.", ["dúvida", "proposta"]),
  m("orcamentos", 5, "Definição do próximo passo", "Olá, [nome]! Gostaria de entender se ainda faz sentido avançarmos com seu orçamento ou se seus planos mudaram desde nossa última conversa.", ["próximo passo", "orçamento"]),
  m("orcamentos", 6, "Orçamento dentro da expectativa", "Olá, [nome]! A proposta que te enviei ficou próxima do que você imaginava ou existe uma diferença importante entre o orçamento e sua expectativa?", ["expectativa", "proposta", "orçamento"]),
  m("orcamentos", 7, "Revisão de prioridades", "Oi, [nome]! Se precisássemos ajustar a proposta para atender melhor ao seu orçamento, quais pontos seriam indispensáveis para você?", ["prioridades", "ajuste", "proposta"]),
  m("orcamentos", 8, "Proposta simplificada", "Olá, [nome]! Podemos avaliar uma versão mais enxuta da proposta, mantendo o que realmente é importante para você. Gostaria que eu verificasse essa possibilidade?", ["simplificada", "enxuta", "proposta"]),
  m("orcamentos", 9, "Identificação do prazo", "Oi, [nome]! Você tem alguma data prevista para precisar de [produto]? Assim conseguimos verificar os prazos e organizar a melhor forma de te atender.", ["prazo", "data"]),
  m("orcamentos", 10, "Confirmação de recebimento", "Olá, [nome]! Só queria confirmar se você conseguiu acessar o orçamento que te enviei. Caso tenha alguma dificuldade, posso encaminhar novamente ou explicar os principais pontos por aqui.", ["recebimento", "confirmação", "orçamento"]),
  m("orcamentos", 11, "Apoio na comparação", "Oi, [nome]! Caso esteja avaliando outros orçamentos, posso te ajudar a comparar o que está incluso em cada proposta. Isso pode facilitar sua decisão. O que acha?", ["comparação", "concorrência", "proposta"]),
  m("orcamentos", 12, "Identificação do fator decisivo", "Olá, [nome]! Na hora de escolher entre as propostas que recebeu, qual é o fator mais importante para você: preço, qualidade, prazo ou condição de pagamento?", ["fator decisivo", "decisão", "comparação"]),
  m("orcamentos", 13, "Apresentação de uma alternativa", "Oi, [nome]! Revendo sua necessidade, acredito que podemos avaliar uma configuração diferente da proposta inicial. Você gostaria de conhecer essa possibilidade?", ["alternativa", "proposta"]),
  m("orcamentos", 14, "Atualização do orçamento", "Olá, [nome]! Já faz algum tempo desde que te enviei o orçamento. Você gostaria que eu verificasse os valores, as condições e a disponibilidade atuais?", ["atualização", "valores", "orçamento"]),
  m("orcamentos", 15, "Organização da negociação", "Oi, [nome]! Estou organizando as propostas que ficaram em aberto. Você prefere que a gente retome seu orçamento agora ou existe uma data mais adequada para conversarmos?", ["organização", "retomada", "data"]),

  // 03 — Clientes que disseram que iriam pensar
  m("pensar", 1, "Identificação da dúvida", "Olá, [nome]! Quando conversamos, você comentou que precisava pensar um pouco. Ficou algum ponto específico que gostaria de avaliar melhor?", ["vou pensar", "dúvida"]),
  m("pensar", 2, "Apoio na decisão", "Oi, [nome]! Sei que essa decisão precisa ser bem avaliada. Existe alguma informação que eu possa te passar para ajudar na sua escolha?", ["decisão", "apoio"]),
  m("pensar", 3, "Identificação da prioridade", "Olá, [nome]! Para tomar sua decisão, o que pesa mais hoje: o investimento, as condições de pagamento ou alguma característica do produto?", ["prioridade", "decisão"]),
  m("pensar", 4, "Comparação de opções", "Oi, [nome]! Se você estiver comparando algumas opções, posso te ajudar a entender as diferenças e encontrar a que melhor atende à sua necessidade.", ["comparação", "concorrência"]),
  m("pensar", 5, "Avanço da negociação", "Olá, [nome]! O que precisaria estar resolvido para você se sentir confortável em avançar com a compra?", ["avanço", "fechamento"]),
  m("pensar", 6, "Identificação da insegurança", "Olá, [nome]! Existe algum ponto da nossa proposta que ainda não te deixou totalmente seguro para tomar uma decisão? Posso esclarecer isso com você.", ["insegurança", "dúvida", "decisão"]),
  m("pensar", 7, "Critérios de escolha", "Oi, [nome]! Para te ajudar a decidir, gostaria de entender quais são os principais critérios que você está considerando antes de realizar essa compra.", ["critérios", "decisão"]),
  m("pensar", 8, "Decisão compartilhada", "Olá, [nome]! Você está avaliando essa compra sozinho ou precisa conversar com mais alguém? Se precisar, posso preparar um resumo da proposta para facilitar essa conversa.", ["sócio", "decisão compartilhada", "resumo"]),
  m("pensar", 9, "Redução da complexidade", "Oi, [nome]! Posso te enviar um resumo com os principais benefícios, valores e condições da nossa proposta para facilitar sua avaliação?", ["resumo", "simplificar", "proposta"]),
  m("pensar", 10, "Identificação do obstáculo", "Olá, [nome]! Se você pudesse resolver apenas um ponto para avançar com essa compra, qual seria? Talvez eu consiga te ajudar justamente nisso.", ["obstáculo", "avanço"]),

  // 04 — Clientes que adiaram a compra
  m("adiaram", 1, "Retomada no momento certo", "Olá, [nome]! Na nossa última conversa, você comentou que deixaria a compra para outro momento. Agora seria uma boa hora para retomarmos?", ["adiou", "retomada"]),
  m("adiaram", 2, "Atualização da necessidade", "Oi, [nome]! Você ainda tem planos de adquirir [produto] ou essa necessidade mudou nos últimos dias?", ["necessidade", "atualização"]),
  m("adiaram", 3, "Planejamento da compra", "Olá, [nome]! Você já tem uma previsão de quando pretende realizar essa compra? Posso te ajudar a organizar as opções com antecedência.", ["planejamento", "prazo"]),
  m("adiaram", 4, "Nova possibilidade", "Oi, [nome]! Podemos avaliar uma alternativa que se encaixe melhor no seu momento atual, caso ainda tenha interesse em [produto].", ["alternativa", "momento"]),
  m("adiaram", 5, "Agendamento de retorno", "Olá, [nome]! Entendo que talvez ainda não seja o momento ideal. Prefere que eu retome nosso contato em alguma data específica?", ["agendamento", "retorno", "follow-up"]),
  m("adiaram", 6, "Retomada na data combinada", "Olá, [nome]! Conforme conversamos anteriormente, estou retomando nosso contato sobre [produto]. Seus planos continuam os mesmos ou houve alguma mudança?", ["data combinada", "retomada", "follow-up"]),
  m("adiaram", 7, "Planejamento antecipado", "Oi, [nome]! Mesmo que você ainda não pretenda comprar agora, posso te ajudar a entender as opções e planejar o investimento. Gostaria de fazer isso?", ["planejamento", "investimento"]),
  m("adiaram", 8, "Mudança de cenário", "Olá, [nome]! Quando conversamos, você preferiu adiar a compra. Queria saber se aquele cenário continua o mesmo ou se agora podemos avaliar novas possibilidades.", ["cenário", "adiou", "retomada"]),
  m("adiaram", 9, "Compra por etapas", "Oi, [nome]! Caso o investimento completo ainda não seja possível neste momento, podemos verificar se existe uma forma de atender sua necessidade por etapas. Faz sentido para você?", ["etapas", "investimento", "alternativa"]),
  m("adiaram", 10, "Definição de prioridade", "Olá, [nome]! O [produto] ainda está nos seus planos para os próximos meses ou deixou de ser uma prioridade? Assim consigo respeitar seu momento e direcionar melhor meu atendimento.", ["prioridade", "planos"]),

  // 05 — Negociações abandonadas
  m("negociacoes", 1, "Identificação do impedimento", "Olá, [nome]! Estávamos avançando bem na negociação sobre [produto]. Aconteceu alguma coisa que impediu a gente de concluir?", ["impedimento", "negociação"]),
  m("negociacoes", 2, "Resolução da pendência", "Oi, [nome]! Gostaria de entender o que ficou pendente na nossa negociação para verificar se consigo resolver isso com você.", ["pendência", "negociação"]),
  m("negociacoes", 3, "Revisão das condições", "Olá, [nome]! Se ainda tiver interesse, podemos revisar as condições da nossa última negociação e avaliar o que é possível ajustar.", ["condições", "ajuste"]),
  m("negociacoes", 4, "Retomada do fechamento", "Oi, [nome]! Nossa negociação ficou em aberto. Ainda faz sentido retomarmos de onde paramos?", ["fechamento", "retomada"]),
  m("negociacoes", 5, "Encerramento respeitoso", "Olá, [nome]! Estou organizando meus atendimentos e gostaria de confirmar se ainda existe interesse em [produto]. Caso seus planos tenham mudado, sem problemas. Fico à disposição.", ["encerramento", "follow-up"]),
  m("negociacoes", 6, "Recuperação de interesse", "Olá, [nome]! Na nossa última conversa, você demonstrou bastante interesse em [produto]. Queria saber se ainda existe essa intenção ou se encontrou outra solução.", ["interesse", "retomada"]),
  m("negociacoes", 7, "Resolução de dificuldade", "Oi, [nome]! Percebi que nossa negociação acabou não avançando. Existe alguma dificuldade que eu possa ajudar a resolver para retomarmos?", ["dificuldade", "negociação"]),
  m("negociacoes", 8, "Reconstrução da proposta", "Olá, [nome]! Se a proposta anterior não fez sentido para você, podemos começar novamente considerando suas prioridades atuais. Gostaria de avaliar essa possibilidade?", ["proposta", "recomeçar", "prioridades"]),
  m("negociacoes", 9, "Próximo passo simplificado", "Oi, [nome]! Se ainda estiver interessado em [produto], podemos retomar nossa negociação por aqui. Qual seria o próximo passo mais confortável para você?", ["próximo passo", "retomada"]),
  m("negociacoes", 10, "Feedback da negociação", "Olá, [nome]! Gostaria de entender melhor sua experiência com nosso atendimento. Houve algum ponto na negociação que fez você decidir não avançar? Seu retorno também pode nos ajudar a melhorar.", ["feedback", "atendimento"]),

  // 06 — Clientes antigos e oportunidades de recompra
  m("recompra", 1, "Reativação de relacionamento", "Olá, [nome]! Tudo bem? Faz algum tempo desde sua última compra. Como estão as coisas por aí? Está precisando de algo em que eu possa ajudar?", ["reativação", "relacionamento"]),
  m("recompra", 2, "Acompanhamento pós-venda", "Oi, [nome]! Gostaria de saber como está sendo sua experiência com [produto]. Está tudo certo ou existe alguma nova necessidade em que posso ajudar?", ["pós-venda", "experiência"]),
  m("recompra", 3, "Venda complementar", "Olá, [nome]! Lembrei da sua última compra e pensei em uma opção de [produto complementar] que pode fazer sentido para você. Posso te apresentar?", ["complementar", "cross-sell"]),
  m("recompra", 4, "Reposição de produto", "Oi, [nome]! Estou entrando em contato para saber se você já está precisando repor [produto] ou se ainda tem quantidade suficiente.", ["reposição", "recompra"]),
  m("recompra", 5, "Apresentação de novidades", "Olá, [nome]! Temos algumas novidades relacionadas ao que você costuma comprar. Gostaria que eu te apresentasse as opções?", ["novidades", "lançamento"]),
  m("recompra", 6, "Identificação de novas necessidades", "Olá, [nome]! Desde nossa última negociação, surgiu alguma nova necessidade relacionada a [produto] em que possamos te ajudar?", ["necessidade", "recompra"]),
  m("recompra", 7, "Planejamento de reposição", "Oi, [nome]! Estou entrando em contato para saber se você já tem previsão da próxima compra de [produto]. Podemos organizar seu atendimento com antecedência.", ["reposição", "planejamento"]),
  m("recompra", 8, "Atualização de catálogo", "Olá, [nome]! Atualizamos nossas opções de [produto] e lembrei de você. Gostaria de receber nosso catálogo atualizado para conhecer as possibilidades?", ["catálogo", "novidades"]),
  m("recompra", 9, "Continuidade do projeto", "Oi, [nome]! Como está o andamento do projeto para o qual você comprou [produto]? Existe alguma próxima etapa em que possamos te atender?", ["projeto", "próxima etapa"]),
  m("recompra", 10, "Ampliação da solução", "Olá, [nome]! Considerando o que você comprou anteriormente, podemos avaliar algumas soluções complementares para atender outras necessidades suas. Gostaria de conhecer?", ["complementar", "ampliação", "cross-sell"]),
  m("recompra", 11, "Recuperação de cliente inativo", "Oi, [nome]! Faz algum tempo que não conversamos. Você continua utilizando [produto] ou mudou sua necessidade desde nossa última compra?", ["inativo", "reativação"]),
  m("recompra", 12, "Condição comercial atualizada", "Olá, [nome]! Gostaria de verificar se você tem alguma necessidade de compra neste momento. Posso consultar nossas condições comerciais atuais e te apresentar as opções disponíveis.", ["condições", "atualização"]),
  m("recompra", 13, "Atendimento preventivo", "Oi, [nome]! Estou entrando em contato com antecedência para saber se você precisará de [produto] nos próximos dias. Assim podemos verificar disponibilidade e evitar imprevistos.", ["preventivo", "disponibilidade", "reposição"]),
  m("recompra", 14, "Feedback e nova oportunidade", "Olá, [nome]! Queria saber como foi sua experiência com nossa última venda. Existe algo que poderíamos melhorar ou alguma nova necessidade em que possamos te ajudar?", ["feedback", "pós-venda"]),
  m("recompra", 15, "Retomada da parceria comercial", "Oi, [nome]! Gostamos muito de ter atendido você anteriormente. Gostaria de saber se existe alguma demanda atual em que possamos voltar a trabalhar juntos.", ["parceria", "reativação"]),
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
