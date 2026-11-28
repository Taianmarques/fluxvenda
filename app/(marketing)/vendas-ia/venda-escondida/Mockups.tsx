// Mockups provisórios desenhados em CSS (sem imagem para baixar). Cada um aceita `src`: quando
// houver o arquivo definitivo (WebP/AVIF em /public, configurado em config.ts → IMAGENS), a
// imagem real entra no lugar mantendo a mesma proporção.

/* eslint-disable @next/next/no-img-element */

function Imagem({ src, alt, prioridade, className }: { src: string; alt: string; prioridade?: boolean; className: string }) {
  return <img src={src} alt={alt} loading={prioridade ? "eager" : "lazy"} fetchPriority={prioridade ? "high" : "auto"} decoding="async" className={`${className} object-contain`} />;
}

// Capa do manual (livro em pé)
// Textos em cqw: a capa se ajusta à própria largura (hero, entregáveis, oferta)
export function CapaManual({ src = "", prioridade = false }: { src?: string; prioridade?: boolean }) {
  if (src) return <Imagem src={src} alt="Manual Venda Escondida" prioridade={prioridade} className="aspect-[3/4] w-full" />;
  return (
    <div className="@container relative aspect-[3/4] w-full">
      <div aria-hidden className="absolute inset-0 translate-x-[3cqw] translate-y-[3cqw] rounded-r-lg rounded-l-sm bg-[#E5E7EB]" />
      <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-r-lg rounded-l-sm bg-[#0F2A1B] p-[9%] shadow-[0_25px_60px_-20px_rgba(0,0,0,.6)]">
        <span aria-hidden className="absolute inset-y-0 left-0 w-[5%] bg-black/25" />
        <span aria-hidden className="absolute -right-[20%] -top-[10%] h-[60%] w-[80%] rounded-full bg-[radial-gradient(closest-side,rgba(74,222,128,.22),transparent)]" />
        <p className="relative text-[5cqw] font-semibold uppercase tracking-[0.2em] text-[#4ADE80]">Método R3</p>
        <div className="relative">
          <p className="font-[family-name:var(--ve-titulo)] text-[10.5cqw] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-white">Venda<br />Escondida</p>
          <p className="mt-[6%] text-[5.6cqw] leading-snug text-[#D1D5DB]">Manual de recuperação de vendas pelo WhatsApp</p>
        </div>
        <div className="relative flex gap-[2.5cqw]">
          {["R1", "R2", "R3"].map(r => (
            <span key={r} className="rounded-full border border-[#4ADE80]/50 px-[3cqw] py-[0.6cqw] text-[4.6cqw] font-semibold text-[#4ADE80]">{r}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Celular com conversa de WhatsApp
export function CelularConversa({ mensagens, compacto = false }: { mensagens: { de: "cliente" | "voce"; texto: string; hora?: string }[]; compacto?: boolean }) {
  return (
    <div className={`mx-auto w-full rounded-[2rem] border-[6px] border-[#111827] bg-[#111827] shadow-[0_25px_60px_-20px_rgba(0,0,0,.55)] ${compacto ? "max-w-[240px]" : "max-w-[300px]"}`}>
      <div className="overflow-hidden rounded-[1.55rem] bg-[#ECE5DD]">
        <div className="flex items-center gap-2 bg-[#075E54] px-3 py-2.5">
          <span className="h-7 w-7 rounded-full bg-white/30" />
          <div className="leading-tight">
            <p className="text-[12px] font-semibold text-white">Cliente</p>
            <p className="text-[10px] text-white">visto por último ontem</p>
          </div>
        </div>
        <div className="space-y-1.5 px-2.5 py-3">
          {mensagens.map((m, i) => (
            <div key={i} className={`flex ${m.de === "voce" ? "justify-end" : "justify-start"}`}>
              <p className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[11.5px] leading-snug text-[#111827] shadow-sm ${m.de === "voce" ? "rounded-tr-none bg-[#DCF8C6]" : "rounded-tl-none bg-white"}`}>
                {m.texto}
                {m.hora && <span className="ml-2 inline-block align-bottom text-[9px] text-[#4B5563]">{m.hora}</span>}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Folha de documento (páginas internas)
export function FolhaDoc({ titulo, linhas = 5, destaque }: { titulo: string; linhas?: number; destaque?: string }) {
  return (
    <div className="aspect-[3/4] w-full rounded-md border border-[#E5E7EB] bg-white p-[10%] shadow-[0_12px_30px_-16px_rgba(17,24,39,.35)]">
      <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#15803D]">{titulo}</p>
      <div className="mt-3 space-y-1.5">
        {Array.from({ length: linhas }).map((_, i) => (
          <span key={i} className={`block h-1.5 rounded-full bg-[#E5E7EB] ${i % 3 === 2 ? "w-3/5" : "w-full"}`} />
        ))}
      </div>
      {destaque && <p className="mt-3 rounded bg-[#F0FDF4] px-2 py-1.5 text-[8.5px] leading-snug text-[#14532D]">{destaque}</p>}
    </div>
  );
}

// Planilha (Mapa do Dinheiro Escondido)
export function Planilha() {
  const linhas: [string, string, string][] = [
    ["Orçamento sem resposta", "R$ 1.200", "Alta"],
    ["Perguntou preço", "R$ 450", "Média"],
    ["Vou pensar", "R$ 2.300", "Alta"],
    ["Cliente antigo", "R$ 800", "Média"],
  ];
  return (
    <div className="w-full overflow-hidden rounded-md border border-[#E5E7EB] bg-white text-[9px] shadow-[0_12px_30px_-16px_rgba(17,24,39,.35)]">
      <p className="bg-[#15803D] px-2.5 py-1.5 font-bold uppercase tracking-[0.1em] text-white">Mapa do Dinheiro Escondido</p>
      <div className="grid grid-cols-[1.6fr_1fr_.8fr] border-b border-[#E5E7EB] bg-[#F8FAF9] px-2.5 py-1 font-semibold text-[#111827]"><span>Situação</span><span>Valor</span><span>Prioridade</span></div>
      {linhas.map(([s, v, p]) => (
        <div key={s} className="grid grid-cols-[1.6fr_1fr_.8fr] border-b border-[#E5E7EB] px-2.5 py-1 text-[#4B5563] last:border-0">
          <span className="truncate">{s}</span><span className="tabular-nums text-[#111827]">{v}</span><span className={p === "Alta" ? "font-semibold text-[#15803D]" : ""}>{p}</span>
        </div>
      ))}
    </div>
  );
}

// Checklist / plano de 7 dias
export function Checklist7Dias() {
  const dias = ["Mapear oportunidades", "Priorizar os 20 primeiros", "Primeira abordagem", "Responder objeções", "Segunda rodada", "Campanha de recompra", "Revisar e repetir"];
  return (
    <div className="w-full rounded-md border border-[#E5E7EB] bg-white p-3 shadow-[0_12px_30px_-16px_rgba(17,24,39,.35)]">
      <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#15803D]">Operação de 7 dias</p>
      <ul className="mt-2 space-y-1">
        {dias.map((d, i) => (
          <li key={d} className="flex items-center gap-1.5 text-[9.5px] text-[#111827]">
            <span className={`flex h-3 w-3 flex-shrink-0 items-center justify-center rounded-[3px] border ${i < 3 ? "border-[#15803D] bg-[#15803D] text-white" : "border-[#D1D5DB]"}`}>{i < 3 ? "✓" : ""}</span>
            <span className="text-[#4B5563]">Dia {i + 1}</span> {d}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Janela de prompt de IA
export function JanelaPrompt() {
  return (
    <div className="w-full overflow-hidden rounded-md border border-[#E5E7EB] bg-white shadow-[0_12px_30px_-16px_rgba(17,24,39,.35)]">
      <div className="flex gap-1 border-b border-[#E5E7EB] bg-[#F8FAF9] px-2.5 py-1.5">
        {[0, 1, 2].map(i => <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" />)}
      </div>
      <div className="space-y-2 p-3 text-[9.5px] leading-snug">
        <p className="rounded-md bg-[#F3F4F6] px-2 py-1.5 text-[#111827]">Reescreva esta mensagem para um cliente que pediu orçamento há 15 dias, em tom cordial e sem parecer cobrança.</p>
        <p className="rounded-md border border-[#BBF7D0] bg-[#F0FDF4] px-2 py-1.5 text-[#14532D]">Olá, Marina! Separei aqui as opções que conversamos…</p>
      </div>
    </div>
  );
}
