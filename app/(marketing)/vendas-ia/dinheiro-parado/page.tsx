import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { fontesVendaEscondida } from "@/app/fontes-venda-escondida";
import { CHECKOUT_URL, OFERTA_SLUG, PRECO_CENTAVOS, PRECO_DE_CENTAVOS, PRODUTO, RASTREAMENTO } from "../venda-escondida/config";
import { OfertaHojeBar } from "../venda-escondida/OfertaHojeBar";
import { MobileStickyCTA } from "../venda-escondida/MobileStickyCTA";
import { Rastreamento } from "../venda-escondida/Rastreamento";
import {
  CaseStudySection, DeliverablesSection, DiagnosisSection, FAQSection, FinalCTASection,
  Footer, GuaranteeSection, HeroSection, MethodR3Section, OfferSection, PainSection, ValueComparisonSection,
} from "../venda-escondida/secoes";
import {
  BonusSection, EscolhasSection, FAQ_EXTRAS, MenosQueSection, NumerosFaixa, OQueMudouSection, PerguntaSimSection,
  Plano7DiasSection, PorQueBaratoSection,
} from "./secoes-novas";

// 2ª landing do Venda Escondida (versão para teste A/B da /vendas-ia/venda-escondida): mesma base,
// com pergunta de dor no topo, faixa de números, "o que mudou", "o que é", bônus numerados,
// "é menos que", pergunta de sim, como recebe, garantia firme, "por que barato" e opção 1 × 2.
// Configurações (preço, checkout, imagens, rodapé, rastreamento, estudos de caso) em config.ts.

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Venda Escondida · Recupere vendas esquecidas no WhatsApp em 3 passos simples",
  description: "Método R3: transforme orçamentos esquecidos, clientes que sumiram e negociações abandonadas em novas vendas pelo WhatsApp, sem gastar mais com anúncios.",
  openGraph: {
    title: "Recupere vendas esquecidas no WhatsApp em 3 passos simples",
    description: "Um plano de 7 dias que mostra quem abordar, o que mandar e como conduzir cada negociação pelo WhatsApp.",
  },
};

export const viewport = { themeColor: "#0D1511", colorScheme: "light" as const };

function brl(centavos: number) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });
}

export default async function DinheiroParadoLanding() {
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
        <HeroSection
          checkout={checkout}
          preTitulo="Mandou orçamento e o cliente sumiu?"
          foto={{ celular: "/venda-escondida/hero-celular.webp", computador: "/venda-escondida/hero-computador.webp", alt: "Homem olhando as conversas no celular" }}
          beneficios={[
            { sigla: "R1", titulo: "Rastrear", texto: "Saiba quem abordar primeiro" },
            { sigla: "R2", titulo: "Reativar", texto: "Retome sem parecer insistente" },
            { sigla: "R3", titulo: "Reconverter", texto: "Contorne objeções e feche a venda" },
          ]}
          titulo={<>Recupere vendas esquecidas no WhatsApp <span className="text-[#4ADE80]">em 3 passos simples.</span></>}
        />
        <NumerosFaixa />
        <DiagnosisSection checkout={checkout} parte="lugares" />
        <Plano7DiasSection checkout={checkout} />
        <PainSection checkout={checkout} />
        <OQueMudouSection />
        <DiagnosisSection checkout={checkout} parte="calculadora" />
        <MethodR3Section checkout={checkout} />
        <CaseStudySection />
        <DeliverablesSection checkout={checkout} semComplementares />
        <BonusSection />
        <ValueComparisonSection checkout={checkout} precoCentavos={precoCentavos} preco={preco} />
        <MenosQueSection preco={preco} />
        <PerguntaSimSection />
        <OfferSection checkout={checkout} preco={preco} precoDe={precoDe} comoRecebe />
        <GuaranteeSection firme />
        <FAQSection preco={preco} extras={FAQ_EXTRAS} />
        <PorQueBaratoSection preco={preco} />
        <EscolhasSection checkout={checkout} preco={preco} />
        <FinalCTASection checkout={checkout} preco={preco} precoDe={precoDe} />
      </main>
      <Footer />

      <MobileStickyCTA href={checkout} preco={preco} precoDe={precoDe} />
    </div>
  );
}
