import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { currentUser } from "@/lib/auth/server";
import { prisma } from "@/lib/prisma";
import { temAcessoAoProduto } from "@/lib/infoprodutos";
import { CATEGORIAS, DIA_CATEGORIAS, type CategoriaId } from "@/lib/venda-escondida/mensagens";
import { BibliotecaMensagens } from "./BibliotecaMensagens";

export const metadata: Metadata = { title: "Biblioteca de Mensagens R3" };

// Biblioteca de Mensagens R3 (/biblioteca/venda-escondida/mensagens). Só existe para os produtos
// listados aqui; o acesso é checado no servidor (sem acesso, volta para a apresentação do produto).
// Link direto da Operação R3: ?categoria=<id> ou ?dia=<1..7>.
const PRODUTOS_COM_BIBLIOTECA = new Set(["venda-escondida"]);

export default async function MensagensPage({ params, searchParams }: {
  params: Promise<{ produto: string }>;
  searchParams: Promise<{ categoria?: string | string[]; dia?: string | string[] }>;
}) {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  const [{ produto: slug }, sp] = await Promise.all([params, searchParams]);
  if (!PRODUTOS_COM_BIBLIOTECA.has(slug)) notFound();

  const produto = await prisma.infoProduto.findUnique({ where: { slug }, select: { id: true, nome: true } });
  if (!produto) notFound();
  if (!(await temAcessoAoProduto(user.id, produto.id))) redirect(`/biblioteca/${slug}`);

  const cat = typeof sp.categoria === "string" && CATEGORIAS.some(c => c.id === sp.categoria) ? (sp.categoria as CategoriaId) : null;
  const diaNum = typeof sp.dia === "string" ? Number(sp.dia) : NaN;
  const dia = Number.isInteger(diaNum) && (DIA_CATEGORIAS[diaNum] || diaNum === 6) ? diaNum : null;

  return <BibliotecaMensagens userId={user.id} produtoSlug={slug} produtoNome={produto.nome} categoriaInicial={cat} diaInicial={dia} />;
}
