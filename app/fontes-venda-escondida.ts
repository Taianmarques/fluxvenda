import { Inter, Manrope } from "next/font/google";

// Fontes da landing "Venda Escondida": títulos em Manrope (700/800) e texto em Inter (400/500/600).
// Arquivo próprio para as outras páginas não carregarem essas fontes.

const titulo = Manrope({ subsets: ["latin"], weight: ["700", "800"], variable: "--ve-titulo", display: "swap" });
const texto = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--ve-texto", display: "swap" });

export const fontesVendaEscondida = `${titulo.variable} ${texto.variable}`;
