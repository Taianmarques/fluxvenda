import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decryptSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth/session";

function matchesAny(pathname: string, patterns: RegExp[]) {
  return patterns.some((p) => p.test(pathname));
}

const PUBLIC_ROUTES: RegExp[] = [
  /^\/$/,
  /^\/produtos(\/.*)?$/,          // landing pages de CRM e Plataforma — públicas, sem login
  /^\/vendas-ia(\/.*)?$/,          // landings de vendas do Vendas IA (100 prompts / 100 ferramentas)
  /^\/links\/?$/,                  // link da bio do Instagram
  /^\/ia-para-empresarios\/?$/,    // landing do programa IA para Empresários
  /^\/ia-para-equipes\/?$/,        // landing do treinamento IA para Equipes
  /^\/maquina-de-vendas\/?$/,      // landing da Máquina de Vendas (estruturação comercial)
  /^\/implantacao-ia\/?$/,         // landing da Implantação de IA para Empresas
  /^\/sign-in(\/.*)?$/,
  /^\/sign-up(\/.*)?$/,
  /^\/esqueci-senha(\/.*)?$/,
  /^\/redefinir-senha(\/.*)?$/,
  /^\/verificar-email(\/.*)?$/,
  /^\/onboarding(\/.*)?$/,
  /^\/entrar(\/.*)?$/,             // página de convite — precisa estar autenticado mas não onboarded
  /^\/api\/webhooks(\/.*)?$/,
  /^\/api\/onboarding(\/.*)?$/,
  /^\/api\/auth(\/.*)?$/,          // login, cadastro, logout, esqueci-senha, etc.
  /^\/api\/equipe\/convite(\/.*)?$/, // info pública do time para a página de convite
  /^\/api\/cron(\/.*)?$/,          // protegido por CRON_SECRET, não por sessão de usuário
  /^\/api\/instagram\/callback$/,  // callback do OAuth — valida via OAuthState, sem sessão
  /^\/loja(\/.*)?$/,               // catálogo público (PWA) — clientes finais, sem login
  /^\/formulario(\/.*)?$/,         // formulário conversacional de captação de lead — sem login
  /^\/api\/formularios(\/.*)?$/,   // GET do formulário + responder pergunta a pergunta — sem sessão
  /^\/agenda(\/.*)?$/,             // agenda do profissional (PWA) — acesso por token secreto
  /^\/agendar(\/.*)?$/,            // página pública de auto-agendamento (PWA)
  /^\/api\/agendar(\/.*)?$/,       // horários livres + criação de agendamento da página pública
  /^\/api\/branding\/icon(\/.*)?$/, // ícones do manifest do PWA — busca sem sessão
  /^\/comprar(\/.*)?$/,            // checkout dos infoprodutos — comprador ainda pode não ter conta
  /^\/api\/comprar(\/.*)?$/,       // cria a cobrança e consulta o status (total sempre calculado no servidor)
  /^\/\.well-known\/oauth-/,       // descoberta do OAuth do conector do Claude
];

const GESTOR_ROUTES: RegExp[] = [/^\/gestor(\/.*)?$/, /^\/ferramentas(\/.*)?$/];

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (matchesAny(pathname, PUBLIC_ROUTES)) return NextResponse.next();

  const session = await decryptSessionToken(request.cookies.get(SESSION_COOKIE_NAME)?.value);

  // Não autenticado → login
  if (!session?.profileId) {
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("redirect_url", request.url);
    return NextResponse.redirect(signInUrl);
  }

  // Vendedor tentando acessar área de gestor
  if (matchesAny(pathname, GESTOR_ROUTES) && session.role === "VENDEDOR") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // /api/mcp fica de fora: tem autenticação própria, e o proxy cortaria corpos acima de 10 MB
    // .mjs: worker do leitor de PDF (public/pdfjs)
    "/((?!_next|api/mcp|[^?]*\\.(?:html?|css|m?js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/api/((?!mcp(?:/|$)).*)",
    "/trpc(.*)",
  ],
};
