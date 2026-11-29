import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { fontesVendaEscondida } from "@/app/fontes-venda-escondida";
import { CHECKOUT_URL, OFERTA_SLUG, PRECO_CENTAVOS, PRECO_DE_CENTAVOS, PRODUTO, RASTREAMENTO } from "./config";
import { OfertaHojeBar } from "./OfertaHojeBar";
import { MobileStickyCTA } from "./MobileStickyCTA";
import { Rastreamento } from "./Rastreamento";
import {
  CaseStudySection, DeliverablesSection, DemonstrationSection, DiagnosisSection, FAQSection, FinalCTASection,
  Footer, GuaranteeSection, HeroSection, MethodR3Section, OfferSection, PainSection, ValueComparisonSection,
} from "./secoes";

// Landing "Venda Escondida" (Método R3). Mesma estrutura da landing Gestor com IA, com
// identidade própria: verde, branco e fundo escuro só na primeira dobra e na oferta.
// Configurações (preço, checkout, imagens, rodapé, rastreamento, estudos de caso) em config.ts.

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Venda Escondida · Tem dinheiro parado no seu WhatsApp",
  description: "Método R3: transforme orçamentos esquecidos, clientes que sumiram e negociações abandonadas em novas vendas pelo WhatsApp, sem gastar mais com anúncios.",
  openGraph: {
    title: "Tem dinheiro parado no seu WhatsApp",
    description: "Um plano de 7 dias que mostra quem abordar, o que mandar e como conduzir cada negociação pelo WhatsApp.",
  },
};

export const viewport = { themeColor: "#0D1511", colorScheme: "light" as const };

function brl(centavos: number) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });
}

export default async function VendaEscondidaLanding() {
  // Se a oferta existir na plataforma, o preço exibido é o cadastrado nela
  const oferta = await prisma.oferta
    .findUnique({ where: { slug: OFERTA_SLUG }, include: { itens: { where: { papel: "PRINCIPAL" }, take: 1 } } })
    .catch(() => null);
  const precoCentavos = oferta?.itens[0]?.precoCentavos ?? PRECO_CENTAVOS;
  const preco = brl(precoCentavos);
  // "de" só aparece se for maior que o preço atual
  const precoDe = PRECO_DE_CENTAVOS > precoCentavos ? brl(PRECO_DE_CENTAVOS).replace(",00", "") : "";
  const checkout = CHECKOUT_URL;

  return (
    // color-scheme: light + cores explícitas: o tema escuro do navegador não altera a página
    <div className={`${fontesVendaEscondida} min-h-screen overflow-x-clip bg-white font-[family-name:var(--ve-texto)] text-[#111827] antialiased [color-scheme:light] pb-24 md:pb-0`}>
      <style>{`
        .ve-faq { interpolate-size: allow-keywords }
        .ve-faq::details-content { block-size: 0; overflow: hidden; transition: block-size .3s ease, content-visibility .3s allow-discrete }
        .ve-faq[open]::details-content { block-size: auto }
        .ve-faq summary::-webkit-details-marker { display: none }
        @media (prefers-reduced-motion: reduce) { .ve-faq::details-content { transition: none } }
      `}</style>

      <Rastreamento metaPixelId={RASTREAMENTO.metaPixelId} ga4Id={RASTREAMENTO.ga4Id} conteudo={{ nome: PRODUTO.nome, valor: precoCentavos / 100 }} />

      {precoDe && <OfertaHojeBar precoDe={precoDe} preco={preco} href={checkout} />}

      <main>
        <HeroSection checkout={checkout} />
        <PainSection checkout={checkout} />
        <DiagnosisSection checkout={checkout} />
        <MethodR3Section checkout={checkout} />
        <DemonstrationSection checkout={checkout} />
        <CaseStudySection />
        <DeliverablesSection checkout={checkout} />
        <ValueComparisonSection checkout={checkout} precoCentavos={precoCentavos} preco={preco} />
        <OfferSection checkout={checkout} preco={preco} precoDe={precoDe} />
        <GuaranteeSection />
        <FAQSection preco={preco} />
        <FinalCTASection checkout={checkout} preco={preco} precoDe={precoDe} />
      </main>
      <Footer />

      <MobileStickyCTA href={checkout} preco={preco} precoDe={precoDe} />
    </div>
  );
}
