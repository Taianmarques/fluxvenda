// Configurações editáveis da landing "Venda Escondida". Tudo o que muda sem mexer no layout fica
// aqui: preço, checkout, vídeo, imagens, suporte, rastreamento e estudos de caso.
//
// Campos vazios ("") ficam ocultos na página ou usam a versão provisória (mockup desenhado em CSS,
// moldura do vídeo). Variáveis de ambiente, quando definidas, têm prioridade.

export const PRODUTO = {
  nome: "Venda Escondida",
  mecanismo: "Método R3",
};

// Preço exibido. Se a oferta OFERTA_SLUG existir na plataforma, a página usa o preço cadastrado nela.
export const PRECO_CENTAVOS = 6700;
export const OFERTA_SLUG = "venda-escondida";

// Checkout: por padrão, o checkout da própria plataforma (/comprar/<oferta>). Para usar um checkout
// externo, defina VENDA_ESCONDIDA_CHECKOUT_URL no .env. Os parâmetros UTM da visita são repassados.
export const CHECKOUT_URL = process.env.VENDA_ESCONDIDA_CHECKOUT_URL?.trim() || `/comprar/${OFERTA_SLUG}`;

// VSL (60 a 90 s): link do Vimeo, do YouTube ou de um arquivo .mp4. Vazio = moldura "vídeo em produção".
export const VSL = {
  url: "",
  // Imagem de capa (WebP/AVIF em /public). Vazio = capa desenhada na página.
  thumbnail: "",
  duracao: "1 min 30 s",
};

// Mockups definitivos (WebP/AVIF em /public, ex.: "/venda-escondida/manual.webp").
// Vazio = mockup provisório desenhado em CSS.
export const IMAGENS = {
  heroProduto: "",
  ofertaProduto: "",
  manual: "",
  mensagens: "",
  objecoes: "",
  prompts: "",
  campanhas: "",
  plano7Dias: "",
};

// Rodapé. Não preencher com dados inventados: o que estiver vazio não aparece.
export const LEGAL = {
  responsavel: "", // ex.: "Razão social · CNPJ 00.000.000/0000-00"
  suporteEmail: "",
  suporteWhatsapp: "", // só números, com DDI e DDD: 5511999999999
  politicaPrivacidadeUrl: "",
  termosUsoUrl: "",
};

// Rastreamento. IDs públicos (aparecem no HTML). Tokens da API de Conversões NUNCA entram aqui:
// eles ficam no servidor/checkout.
export const RASTREAMENTO = {
  metaPixelId: process.env.VENDA_ESCONDIDA_META_PIXEL_ID?.trim() ?? "",
  ga4Id: process.env.VENDA_ESCONDIDA_GA4_ID?.trim() ?? "",
};

// Estudos de caso. A seção fica oculta enquanto a lista estiver vazia. Só resultados reais,
// com autorização, e prints anonimizados.
export type EstudoDeCaso = {
  segmento: string;
  resumo: string;
  abordados?: number;
  conversasRetomadas?: number;
  negociacoesRecuperadas?: number;
  vendas?: number;
  faturamentoRecuperadoCentavos?: number;
  prints?: { src: string; alt: string }[];
};
export const ESTUDOS_DE_CASO: EstudoDeCaso[] = [];
