"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { embedDoVideo } from "@/lib/video";
import { rastrear } from "./Rastreamento";

// Player da VSL: mostra a capa com botão de play e só carrega o vídeo quando a pessoa clica (sem
// autoplay com áudio e sem pesar o carregamento). Mede reprodução e 25/50/75/100% no .mp4, no
// Vimeo e no YouTube (via mensagens do player). Espaço 16:9 reservado desde o início (sem CLS).

const MARCOS = [25, 50, 75, 100];

export function VSLPlayer({ url, thumbnail, titulo, duracao }: { url: string; thumbnail: string; titulo: string; duracao: string }) {
  const [tocando, setTocando] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);
  const atingidos = useRef(new Set<number>());

  const relativoMp4 = url.startsWith("/") && /\.mp4$/i.test(url);
  const embed = relativoMp4 ? { tipo: "arquivo" as const, src: url } : embedDoVideo(url);

  function progresso(pct: number) {
    for (const m of MARCOS) {
      if (pct >= m - 0.5 && !atingidos.current.has(m)) {
        atingidos.current.add(m);
        rastrear(`VSL_${m}`, { percent: m });
      }
    }
  }

  // Vimeo e YouTube avisam o progresso por postMessage
  useEffect(() => {
    if (!tocando || !embed || embed.tipo !== "iframe") return;
    let duracaoYt = 0;
    const aoMensagem = (e: MessageEvent) => {
      if (e.source !== iframe.current?.contentWindow) return;
      let d: unknown = e.data;
      if (typeof d === "string") { try { d = JSON.parse(d); } catch { return; } }
      const msg = d as { event?: string; data?: { percent?: number }; info?: { currentTime?: number; duration?: number } };
      if (embed.provedor === "vimeo") {
        if (msg.event === "ready") {
          iframe.current?.contentWindow?.postMessage(JSON.stringify({ method: "addEventListener", value: "playProgress" }), "*");
        } else if (msg.event === "playProgress" && typeof msg.data?.percent === "number") {
          progresso(msg.data.percent * 100);
        }
      } else if (msg.info) {
        if (msg.info.duration) duracaoYt = msg.info.duration;
        if (duracaoYt && typeof msg.info.currentTime === "number") progresso((msg.info.currentTime / duracaoYt) * 100);
      }
    };
    window.addEventListener("message", aoMensagem);
    // YouTube só manda o progresso depois de "listening"
    const t = embed.provedor === "youtube"
      ? setTimeout(() => iframe.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: "ve-vsl" }), "*"), 1200)
      : undefined;
    return () => { window.removeEventListener("message", aoMensagem); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tocando]);

  function tocar() {
    if (!embed) return;
    setTocando(true);
    rastrear("VSL_Play", { video: titulo });
  }

  const srcIframe = embed?.tipo === "iframe"
    ? `${embed.src}&autoplay=1${embed.provedor === "youtube" ? `&enablejsapi=1&origin=${encodeURIComponent(typeof window === "undefined" ? "" : window.location.origin)}` : "&api=1"}`
    : "";

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0D1511] shadow-[0_30px_80px_-30px_rgba(13,21,17,.55)]">
      {tocando && embed?.tipo === "iframe" && (
        <iframe ref={iframe} src={srcIframe} title={titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full" />
      )}
      {tocando && embed?.tipo === "arquivo" && (
        <video
          src={embed.src}
          autoPlay
          controls
          playsInline
          className="absolute inset-0 h-full w-full bg-black"
          onTimeUpdate={e => { const v = e.currentTarget; if (v.duration) progresso((v.currentTime / v.duration) * 100); }}
          onEnded={() => progresso(100)}
        />
      )}
      {!tocando && (
        <button
          type="button"
          onClick={tocar}
          disabled={!embed}
          aria-label={embed ? `Assistir: ${titulo}` : "Vídeo em produção"}
          className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 text-center focus-visible:outline-3 focus-visible:outline-offset-[-6px] focus-visible:outline-[#4ADE80] disabled:cursor-default"
        >
          {thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumbnail} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <span aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_45%,#163322_0%,#0D1511_70%)]">
              {/* Capa provisória: conversas "escondidas" ao fundo */}
              <span className="absolute left-[7%] top-[16%] hidden sm:block h-9 w-44 rounded-2xl rounded-tl-sm bg-white/[.07]" />
              <span className="absolute left-[12%] top-[34%] hidden sm:block h-9 w-56 rounded-2xl rounded-tl-sm bg-white/[.05]" />
              <span className="absolute right-[8%] top-[22%] hidden sm:block h-9 w-40 rounded-2xl rounded-tr-sm bg-[#15803D]/25" />
              <span className="absolute right-[12%] bottom-[22%] hidden sm:block h-9 w-52 rounded-2xl rounded-tr-sm bg-[#15803D]/20" />
              <span className="absolute left-[9%] bottom-[18%] hidden sm:block h-9 w-36 rounded-2xl rounded-tl-sm bg-white/[.06]" />
            </span>
          )}
          {thumbnail && <span aria-hidden className="absolute inset-0 bg-black/30" />}
          <span className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#15803D] text-white shadow-[0_10px_40px_-8px_rgba(21,128,61,.8)] transition-transform group-hover:scale-105 group-disabled:bg-[#1F2D25]">
            <Play size={28} className="ml-1" fill="currentColor" />
          </span>
          <span className="relative px-6">
            <span className="block text-base sm:text-lg font-semibold text-white">{embed ? "Assista antes de continuar" : "Vídeo em produção"}</span>
            <span className="mt-1 block text-sm text-[#D1D5DB]">{embed ? `${duracao} · com som` : "Em breve, a explicação completa em 90 segundos"}</span>
          </span>
        </button>
      )}
    </div>
  );
}
