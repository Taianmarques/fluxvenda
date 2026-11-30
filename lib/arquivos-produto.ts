import path from "node:path";
import { MEDIA_DIR } from "@/lib/media-store";

// Arquivos para baixar/ler dos infoprodutos (manual em PDF, planilhas…). Ficam no disco da VPS,
// FORA da pasta pública: <MEDIA_DIR>/infoprodutos/<slug-do-produto>/<arquivo>. Só são entregues pela
// rota /api/biblioteca/<slug>/arquivos/<id>, que confere login e acesso ao produto.
//
// Para incluir um arquivo: copie para essa pasta no servidor e adicione um registro aqui.

export type ArquivoProduto = {
  id: string; // usado na URL
  arquivo: string; // nome no disco
  titulo: string;
  descricao: string;
  nomeDownload: string; // nome com que o arquivo é baixado
  tipo: "pdf" | "planilha";
  paginas?: number;
};

export const ARQUIVOS_PRODUTO: Record<string, ArquivoProduto[]> = {
  "venda-escondida": [
    {
      id: "manual",
      arquivo: "manual.pdf",
      titulo: "Manual Venda Escondida",
      descricao: "O passo a passo completo do Método R3: leia online ou baixe o PDF.",
      nomeDownload: "Venda Escondida - Manual do Metodo R3.pdf",
      tipo: "pdf",
      paginas: 19,
    },
    {
      id: "mapa",
      arquivo: "mapa-do-dinheiro-escondido.xlsx",
      titulo: "Planilha Mapa do Dinheiro Escondido",
      descricao: "Liste suas oportunidades, some os valores e veja por onde começar. Abra no Excel ou no Google Planilhas.",
      nomeDownload: "Mapa do Dinheiro Escondido - Metodo R3.xlsx",
      tipo: "planilha",
    },
  ],
};

export function arquivoDoProduto(slug: string, id: string) {
  return ARQUIVOS_PRODUTO[slug]?.find(a => a.id === id) ?? null;
}

export function caminhoArquivo(slug: string, a: ArquivoProduto) {
  return path.join(MEDIA_DIR, "infoprodutos", slug, a.arquivo);
}

export const MIME_ARQUIVO: Record<ArquivoProduto["tipo"], string> = {
  pdf: "application/pdf",
  planilha: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};
