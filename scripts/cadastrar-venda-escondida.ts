// Cadastra o produto "Venda Escondida" (formato curso) e a oferta de checkout /comprar/venda-escondida
// por R$ 47,90. A oferta nasce ATIVA em MODO TESTE (sandbox do Asaas, sem dinheiro real); desligue o
// modo teste no admin quando for vender de verdade. O conteúdo (aulas, mensagens, respostas…) é
// cadastrado depois no admin.
//
// Uso (no servidor, dentro de ~/fluxvenda):
//   npx tsx scripts/cadastrar-venda-escondida.ts            → só mostra o que faria (não grava)
//   npx tsx scripts/cadastrar-venda-escondida.ts --aplicar  → grava
//
// Seguro para rodar de novo: produto e oferta são reaproveitados pelo slug; o item principal é
// criado só se não existir (o preço de um item existente não é alterado).
import { prisma } from "../lib/prisma";

const APLICAR = process.argv.includes("--aplicar");

const PRODUTO = {
  slug: "venda-escondida",
  nome: "Venda Escondida",
  beneficio: "Recupere vendas esquecidas no WhatsApp com o Método R3, sem gastar mais com anúncios.",
  descricao: "Manual do Método R3 (Rastrear, Reativar, Reconverter), 70 mensagens prontas para WhatsApp, 30 respostas para objeções, 10 prompts de IA, 5 campanhas de recuperação e o plano de execução de 7 dias.",
  categoria: "Vendas",
  icone: "message-circle",
};
const OFERTA = { slug: "venda-escondida", nome: "Venda Escondida" };
const PRECO_CENTAVOS = 4790;

async function main() {
  console.log(APLICAR ? "APLICANDO" : "SIMULAÇÃO (nada é gravado; use --aplicar)");

  let produto = await prisma.infoProduto.findUnique({ where: { slug: PRODUTO.slug } });
  if (produto) {
    console.log(`Produto já existe (${produto.id}) · publicado=${produto.publicado} · formato=${produto.formato}`);
    if (APLICAR && (!produto.publicado || produto.formato !== "curso")) {
      produto = await prisma.infoProduto.update({ where: { id: produto.id }, data: { publicado: true, formato: "curso" } });
      console.log("  → publicado e formato curso");
    }
  } else {
    console.log(`Criar produto "${PRODUTO.nome}" (/biblioteca/${PRODUTO.slug}), formato curso, publicado`);
    if (APLICAR) produto = await prisma.infoProduto.create({ data: { ...PRODUTO, formato: "curso", publicado: true, precoReferenciaCentavos: PRECO_CENTAVOS } });
  }

  let oferta = await prisma.oferta.findUnique({ where: { slug: OFERTA.slug }, include: { itens: true } });
  if (oferta) {
    console.log(`Oferta já existe (${oferta.id}) · ativa=${oferta.ativa} · sandbox=${oferta.sandbox} · ${oferta.itens.length} itens (não altero ativa/sandbox)`);
  } else {
    console.log(`Criar oferta "${OFERTA.nome}" (/comprar/${OFERTA.slug}) ATIVA em MODO TESTE`);
    if (APLICAR) oferta = await prisma.oferta.create({ data: { ...OFERTA, ativa: true, sandbox: true }, include: { itens: true } });
  }

  const temItem = oferta?.itens.some(i => i.produtoId === produto?.id);
  if (temItem) {
    console.log("Item principal já existe (preço mantido)");
  } else {
    console.log(`Criar item PRINCIPAL: ${PRODUTO.nome} por R$ ${(PRECO_CENTAVOS / 100).toFixed(2).replace(".", ",")}`);
    if (APLICAR && oferta && produto) {
      await prisma.ofertaItem.create({ data: { ofertaId: oferta.id, produtoId: produto.id, papel: "PRINCIPAL", precoCentavos: PRECO_CENTAVOS, ordem: 0 } });
    }
  }
  console.log(APLICAR ? "Pronto." : "Simulação concluída. Rode de novo com --aplicar para gravar.");
}

main()
  .catch(err => { console.error(err); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
