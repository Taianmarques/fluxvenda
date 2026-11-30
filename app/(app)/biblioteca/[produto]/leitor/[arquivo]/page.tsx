import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { currentUser } from "@/lib/auth/server";
import { prisma } from "@/lib/prisma";
import { temAcessoAoProduto } from "@/lib/infoprodutos";
import { arquivoDoProduto } from "@/lib/arquivos-produto";
import { LeitorPDF } from "./LeitorPDF";

export const metadata: Metadata = { title: "Leitor" };

// Leitor online de um arquivo do produto (/biblioteca/<slug>/leitor/<id>). Acesso checado aqui e
// de novo na rota que entrega o arquivo.
export default async function LeitorPage({ params }: { params: Promise<{ produto: string; arquivo: string }> }) {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  const { produto: slug, arquivo: id } = await params;
  const arquivo = arquivoDoProduto(slug, id);
  if (!arquivo || arquivo.tipo !== "pdf") notFound();

  const produto = await prisma.infoProduto.findUnique({ where: { slug }, select: { id: true, nome: true } });
  if (!produto) notFound();
  if (!(await temAcessoAoProduto(user.id, produto.id))) redirect(`/biblioteca/${slug}`);

  return (
    <LeitorPDF
      titulo={arquivo.titulo}
      src={`/api/biblioteca/${slug}/arquivos/${arquivo.id}`}
      voltarHref={`/biblioteca/${slug}`}
      voltarRotulo={produto.nome}
      chaveProgresso={`ve-leitor:${user.id}:${slug}:${arquivo.id}`}
    />
  );
}
