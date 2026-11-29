"use client";

import { useEffect, useState } from "react";

// Peças comuns das ferramentas do Venda Escondida (Biblioteca de Mensagens e Arsenal R3).

// Favoritos guardados neste navegador, por usuário (chave completa do localStorage)
export function useFavoritos(chave: string) {
  const [favs, setFavs] = useState<Set<string>>(new Set());
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const salvo = JSON.parse(localStorage.getItem(chave) ?? "[]");
        if (Array.isArray(salvo)) setFavs(new Set(salvo.filter((x): x is string => typeof x === "string")));
      } catch { /* sem armazenamento: favoritos só nesta visita */ }
    }, 0);
    return () => clearTimeout(t);
  }, [chave]);
  const alternar = (id: string) => setFavs(atual => {
    const novo = new Set(atual);
    if (novo.has(id)) novo.delete(id); else novo.add(id);
    try { localStorage.setItem(chave, JSON.stringify([...novo])); } catch { /* idem */ }
    return novo;
  });
  return { favs, alternar };
}

export async function copiarTexto(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const t = document.createElement("textarea");
    t.value = texto;
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  }
}
