"use client";

import { useEffect } from "react";
import Script from "next/script";

// Rastreamento da landing: Meta Pixel + GA4 (só carregam se os IDs estiverem configurados),
// eventos da página e repasse dos parâmetros UTM para o checkout.
//
// Eventos:
//   PageView           → automático (snippet do Pixel / config do GA4)
//   ViewContent        → ao abrir a página
//   ClicouCTA          → clique em qualquer botão de compra (data-ve-cta="local")
//   VSL_Play, VSL_25…  → reprodução e progresso da VSL (VSLPlayer)
//   UsouCalculadora    → 1ª interação com a calculadora
//   ViuOferta          → seção #oferta entrou na tela
// InitiateCheckout e Purchase NÃO disparam aqui: o primeiro é do checkout ao iniciar de fato, o
// segundo só depois da confirmação do pagamento (servidor/API de Conversões).

type Fbq = (...a: unknown[]) => void;
type Gtag = (...a: unknown[]) => void;
type Janela = Window & { fbq?: Fbq; gtag?: Gtag };

const EVENTOS_PADRAO_META = new Set(["ViewContent", "PageView", "Lead", "InitiateCheckout"]);

// Eventos disparados antes de o Pixel/GA4 terminar de carregar esperam numa fila curta
const fila: [string, Record<string, unknown> | undefined][] = [];
let timer: ReturnType<typeof setInterval> | null = null;
let tentativas = 0;

function enviar(evento: string, params?: Record<string, unknown>) {
  const w = window as Janela;
  if (typeof w.fbq === "function") w.fbq(EVENTOS_PADRAO_META.has(evento) ? "track" : "trackCustom", evento, params ?? {});
  if (typeof w.gtag === "function") w.gtag("event", evento, params ?? {});
}

function pronto() {
  const w = window as Janela;
  return typeof w.fbq === "function" || typeof w.gtag === "function";
}

export function rastrear(evento: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (pronto()) { enviar(evento, params); return; }
  fila.push([evento, params]);
  if (timer) return;
  tentativas = 0;
  timer = setInterval(() => {
    tentativas++;
    if (pronto()) {
      fila.splice(0).forEach(([e, p]) => enviar(e, p));
    } else if (tentativas < 20) {
      return;
    } else {
      fila.length = 0; // nenhum rastreador configurado/carregado: descarta
    }
    if (timer) clearInterval(timer);
    timer = null;
  }, 500);
}

// Parâmetros de origem que seguem para o checkout
const PARAMS_REPASSADOS = /^(utm_[a-z_]+|fbclid|gclid|wbraid|gbraid|src|ref)$/i;

function comOrigem(href: string, origem: URLSearchParams) {
  try {
    const u = new URL(href, window.location.href);
    origem.forEach((v, k) => { if (PARAMS_REPASSADOS.test(k) && !u.searchParams.has(k)) u.searchParams.set(k, v.slice(0, 200)); });
    return u.origin === window.location.origin ? `${u.pathname}${u.search}${u.hash}` : u.toString();
  } catch {
    return href;
  }
}

export function Rastreamento({ metaPixelId, ga4Id, conteudo }: { metaPixelId: string; ga4Id: string; conteudo: { nome: string; valor: number } }) {
  const pixel = /^\d{5,20}$/.test(metaPixelId) ? metaPixelId : "";
  const ga = /^G-[A-Z0-9]{4,20}$/i.test(ga4Id) ? ga4Id : "";

  useEffect(() => {
    rastrear("ViewContent", { content_name: conteudo.nome, value: conteudo.valor, currency: "BRL", content_type: "product" });

    // UTMs nos links de compra (vale também para abrir em nova aba)
    const origem = new URLSearchParams(window.location.search);
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-ve-cta]"));
    if ([...origem.keys()].some(k => PARAMS_REPASSADOS.test(k))) {
      links.forEach(a => a.setAttribute("href", comOrigem(a.getAttribute("href") ?? "", origem)));
    }

    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[data-ve-cta]");
      if (a) rastrear("ClicouCTA", { local: a.getAttribute("data-ve-cta") });
    };
    document.addEventListener("click", aoClicar, true);

    // Visualização da oferta (uma vez)
    const oferta = document.getElementById("oferta");
    let obs: IntersectionObserver | null = null;
    if (oferta && "IntersectionObserver" in window) {
      obs = new IntersectionObserver(entradas => {
        if (entradas.some(en => en.isIntersecting)) {
          rastrear("ViuOferta", { value: conteudo.valor, currency: "BRL" });
          obs?.disconnect();
        }
      }, { threshold: 0.3 });
      obs.observe(oferta);
    }
    return () => { document.removeEventListener("click", aoClicar, true); obs?.disconnect(); };
  }, [conteudo.nome, conteudo.valor]);

  return (
    <>
      {pixel && (
        <Script id="ve-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView');`}
        </Script>
      )}
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ve-ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
    </>
  );
}
