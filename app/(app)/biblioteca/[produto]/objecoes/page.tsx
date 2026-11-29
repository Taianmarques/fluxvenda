import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { currentUser } from "@/lib/auth/server";
import { prisma } from "@/lib/prisma";
import { temAcessoAoProduto } from "@/lib/infoprodutos";
import { OBJECOES, type ObjecaoId } from "@/lib/venda-escondida/objecoes";
import { ArsenalR3 } from "./ArsenalR3";

export const metadata: Metadata = { title: "Arsenal R3" };

// Arsenal R3 (/biblioteca/venda-escondida/objecoes): respostas para objeções. Só existe para os
// produtos listados aqui; acesso checado no servidor. Links diretos: ?objecao=<id>, ?dia=6.
const PRODUTOS_COM_ARSENAL = new Set(["venda-escondida"]);

export default async function ObjecoesPage({ params, searchParams }: {
  params: Promise<{ produto: string }>;
  searchParams: Promise<{ objecao?: string | string[]; dia?: string | string[] }>;
}) {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  const [{ produto: slug }, sp] = await Promise.all([params, searchParams]);
  if (!PRODUTOS_COM_ARSENAL.has(slug)) notFound();

  const produto = await prisma.infoProduto.findUnique({ where: { slug }, select: { id: true, nome: true } });
  if (!produto) notFound();
  if (!(await temAcessoAoProduto(user.id, produto.id))) redirect(`/biblioteca/${slug}`);

  const objecao = typeof sp.objecao === "string" && OBJECOES.some(o => o.id === sp.objecao) ? (sp.objecao as ObjecaoId) : null;
  const dia = sp.dia === "6" ? 6 : null;

  return <ArsenalR3 userId={user.id} produtoSlug={slug} produtoNome={produto.nome} objecaoInicial={objecao} diaInicial={dia} />;
}
