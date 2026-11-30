import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth/server";
import { prisma } from "@/lib/prisma";
import { temAcessoAoProduto } from "@/lib/infoprodutos";
import { MIME_ARQUIVO, arquivoDoProduto, caminhoArquivo } from "@/lib/arquivos-produto";

// Entrega um arquivo do infoproduto (PDF do manual…) só para quem tem acesso ao produto.
// ?download=1 baixa; sem ele, o PDF abre no navegador/leitor (planilha sempre baixa).
export async function GET(req: Request, { params }: { params: Promise<{ produto: string; arquivo: string }> }) {
  const user = await currentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Faça login para acessar este arquivo." }, { status: 401 });

  const { produto: slug, arquivo: id } = await params;
  const arquivo = arquivoDoProduto(slug, id);
  if (!arquivo) return NextResponse.json({ error: "Arquivo não encontrado." }, { status: 404 });

  const produto = await prisma.infoProduto.findUnique({ where: { slug }, select: { id: true } });
  if (!produto || !(await temAcessoAoProduto(user.id, produto.id))) {
    return NextResponse.json({ error: "Você não tem acesso a este arquivo." }, { status: 403 });
  }

  let dados: Buffer;
  try {
    dados = await readFile(caminhoArquivo(slug, arquivo));
  } catch {
    return NextResponse.json({ error: "Arquivo indisponível no momento." }, { status: 404 });
  }

  const download = arquivo.tipo !== "pdf" || new URL(req.url).searchParams.get("download") === "1";
  const nome = encodeURIComponent(arquivo.nomeDownload);
  return new NextResponse(new Uint8Array(dados), {
    headers: {
      "Content-Type": MIME_ARQUIVO[arquivo.tipo],
      "Content-Length": String(dados.length),
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename*=UTF-8''${nome}`,
      "Cache-Control": "private, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
