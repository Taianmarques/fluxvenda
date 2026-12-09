"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, X } from "lucide-react";
import { classeBotao, linkWhatsapp } from "../_marca-taian/ui";

// Formulário curto de qualificação do "Agendar diagnóstico". Abre num <dialog>; ao enviar, monta a
// mensagem com as respostas e abre o WhatsApp do Taian (nada é gravado no servidor).

const ID_DIALOGO = "form-diagnostico";

const OBJETIVOS = [
  "Reduzir custos operacionais",
  "Aumentar a produtividade da equipe",
  "Automatizar processos",
  "Aumentar vendas",
  "Implementar IA em vários departamentos",
];

const FAIXAS_COLABORADORES = ["1 a 10", "11 a 50", "51 a 200", "Mais de 200"];

export function BotaoDiagnostico({ texto = "AGENDAR DIAGNÓSTICO", grande = true, className = "" }: { texto?: string; grande?: boolean; className?: string }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-controls={ID_DIALOGO}
      onClick={() => (document.getElementById(ID_DIALOGO) as HTMLDialogElement | null)?.showModal()}
      className={`${classeBotao(grande)} ${className}`}
    >
      {texto} <ArrowRight size={grande ? 20 : 18} aria-hidden className="flex-shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </button>
  );
}

const campo = "mt-1.5 w-full rounded-xl border border-[#FFFFFF]/12 bg-[#0C0907] px-4 text-[16px] text-[#FAFAF9] outline-none placeholder:text-[#57534E] focus:border-[#F97316]/70";

function Campo({ rotulo, nome, obrigatorio = false, tipo = "text", autoComplete, inputMode }: {
  rotulo: string; nome: string; obrigatorio?: boolean; tipo?: string; autoComplete?: string; inputMode?: "tel" | "text";
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-[#D6D3D1]">{rotulo}</label>
      <input id={id} name={nome} type={tipo} required={obrigatorio} autoComplete={autoComplete} inputMode={inputMode} className={`${campo} h-12`} />
    </div>
  );
}

export function FormDiagnostico() {
  const [enviado, setEnviado] = useState(false);
  const idTitulo = useId();
  const idColab = useId();
  const idDesafio = useId();

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim() || "—";
    const mensagem = [
      "Olá, Taian! Quero agendar o Diagnóstico de Inteligência Artificial.",
      "",
      `Nome: ${v("nome")}`,
      `Empresa: ${v("empresa")}`,
      `WhatsApp: ${v("whatsapp")}`,
      `Segmento: ${v("segmento")}`,
      `Colaboradores: ${v("colaboradores")}`,
      `Principal objetivo com IA: ${v("objetivo")}`,
      `Principal desafio: ${v("desafio")}`,
    ].join("\n");
    window.open(linkWhatsapp(mensagem), "_blank", "noopener,noreferrer");
    setEnviado(true);
  }

  function fechar() {
    (document.getElementById(ID_DIALOGO) as HTMLDialogElement | null)?.close();
    setEnviado(false);
  }

  return (
    <dialog
      id={ID_DIALOGO}
      aria-labelledby={idTitulo}
      onClick={e => { if (e.target === e.currentTarget) fechar(); }}
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-[#F97316]/30 bg-[#14100D] p-0 text-[#FAFAF9] shadow-[0_0_80px_-20px_rgba(249,115,22,.5)] backdrop:bg-[#000000]/75 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-5 sm:p-7">
        <button type="button" onClick={fechar} aria-label="Fechar" className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-[#A8A29E] hover:bg-[#FFFFFF]/[.06] hover:text-[#FAFAF9]">
          <X size={20} aria-hidden />
        </button>
        <h2 id={idTitulo} className="pr-10 font-[family-name:var(--ve-titulo)] text-2xl font-extrabold tracking-[-0.02em]">Diagnóstico de Inteligência Artificial</h2>

        {enviado ? (
          <div className="mt-4 space-y-4">
            <p className="text-[15px] leading-relaxed text-[#D6D3D1]">Abrimos o WhatsApp com suas respostas. É só enviar a mensagem para agendarmos seu diagnóstico.</p>
            <button type="button" onClick={fechar} className={`${classeBotao(false)} w-full`}>Fechar</button>
          </div>
        ) : (
          <>
            <p className="mt-2 text-[15px] leading-relaxed text-[#A8A29E]">Preencha seus dados para dar o primeiro passo na implantação de IA na sua empresa.</p>
            <form onSubmit={enviar} className="mt-6 space-y-4">
              <Campo rotulo="Seu nome" nome="nome" obrigatorio autoComplete="name" />
              <Campo rotulo="Nome da empresa" nome="empresa" obrigatorio autoComplete="organization" />
              <Campo rotulo="WhatsApp" nome="whatsapp" obrigatorio tipo="tel" autoComplete="tel" inputMode="tel" />
              <Campo rotulo="Segmento da empresa" nome="segmento" />
              <div>
                <label htmlFor={idColab} className="text-sm font-semibold text-[#D6D3D1]">Quantidade de colaboradores</label>
                <select id={idColab} name="colaboradores" defaultValue="" className={`${campo} h-12`}>
                  <option value="" disabled>Selecione</option>
                  {FAIXAS_COLABORADORES.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <fieldset>
                <legend className="text-sm font-semibold text-[#D6D3D1]">Qual seu principal objetivo com IA?</legend>
                <div className="mt-2 space-y-2">
                  {OBJETIVOS.map(o => (
                    <label key={o} className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[.03] px-4 py-3 text-[15px] text-[#D6D3D1] has-[:checked]:border-[#F97316]/60 has-[:checked]:bg-[#F97316]/[.08] has-[:checked]:text-[#FAFAF9]">
                      <input type="radio" name="objetivo" value={o} className="h-4 w-4 flex-shrink-0 accent-[#F97316]" />{o}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor={idDesafio} className="text-sm font-semibold text-[#D6D3D1]">Qual o principal desafio da sua empresa atualmente?</label>
                <textarea id={idDesafio} name="desafio" rows={3} className={`${campo} resize-y py-3`} />
              </div>
              <button type="submit" className={`${classeBotao(true)} w-full`}>
                AGENDAR DIAGNÓSTICO <ArrowRight size={20} aria-hidden className="flex-shrink-0" />
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
