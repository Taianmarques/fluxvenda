const UAZAPI_URL = process.env.UAZAPI_URL ?? "";
const UAZAPI_TOKEN = process.env.UAZAPI_TOKEN ?? "";
const UAZAPI_ADMIN_TOKEN = process.env.UAZAPI_ADMIN_TOKEN ?? "";

// Sem isso, uma instabilidade na UazAPI (ex: incidente de datacenter deles) trava CADA chamada
// por 10s (timeout padrão de conexão do fetch) antes de falhar — com várias mensagens chegando
// ao mesmo tempo, essas esperas se acumulam e deixam o CRM inteiro lento, não só o envio.
// Reduzido pra falhar mais rápido; segue dando folga de sobra pro tempo normal de resposta.
const UAZAPI_TIMEOUT_MS = 6000;

// Envio/download de mídia é mais lento que texto de verdade — a UazAPI processa o arquivo do
// lado dela (ex: converter áudio pra OGG) antes de responder, e isso passa fácil de 6s mesmo
// sem nenhuma instabilidade. 6s nessas chamadas específicas causava timeout em envio/recebimento
// de mídia normal, sem nenhum problema real na UazAPI por trás.
const UAZAPI_MEDIA_TIMEOUT_MS = 20000;

// Grupo (isGroup) não é número de telefone — usa o id do grupo direto, com o sufixo "@g.us"
// (mesma convenção que a UazAPI já usa pra chatId em getChatProfilePicture abaixo). Formatar
// como telefone brasileiro (dígitos + prefixo 55) corromperia o id do grupo.
export function formatPhone(phone: string, isGroup = false): string {
  if (isGroup) return `${phone}@g.us`;
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("55") ? digits : `55${digits}`;
}

// `replyId` = messageid da mensagem citada (reply nativo do WhatsApp).
// Retorna o messageid da mensagem enviada (usado pra permitir citações futuras), ou null.
async function sendText(url: string, token: string, phone: string, text: string, replyId?: string, isGroup = false): Promise<string | null> {
  const number = formatPhone(phone, isGroup);

  const res = await fetch(`${url}/send/text`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify({ number, text, ...(replyId && { replyid: replyId }) }),
    // Envio espera a entrega no WhatsApp, não só a UazAPI responder — com a UazAPI lenta, 6s
    // abortava envios que ainda chegavam no cliente: CRM mostrava erro, atendente reenviava e o
    // cliente recebia duplicado. Mesmo limite do envio de mídia.
    signal: AbortSignal.timeout(UAZAPI_MEDIA_TIMEOUT_MS),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`[whatsapp] Erro ao enviar mensagem: ${res.status} ${body}`);
    return null;
  }

  const data = await res.json().catch(() => null);
  return data?.messageid ?? data?.id ?? null;
}

// Envia pela instância global da plataforma (notificações de onboarding, etc.)
export async function sendWhatsAppText(phone: string, text: string): Promise<string | null> {
  if (!UAZAPI_URL || !UAZAPI_TOKEN) {
    console.warn("[whatsapp] UazAPI não configurado — mensagem não enviada");
    return null;
  }
  return sendText(UAZAPI_URL, UAZAPI_TOKEN, phone, text);
}

// Envia pela instância própria de uma empresa (agente de atendimento por equipe)
export async function sendWhatsAppTextAsTeam(token: string, phone: string, text: string, replyId?: string, isGroup = false): Promise<string | null> {
  if (!UAZAPI_URL || !token) {
    console.warn("[whatsapp] Instância da equipe não configurada — mensagem não enviada");
    return null;
  }
  return sendText(UAZAPI_URL, token, phone, text, replyId, isGroup);
}

// "audio" = arquivo comum (aparece como anexo encaminhado); "myaudio" = nota de voz nativa
// (balão com forma de onda e ícone de microfone) — usar "myaudio" para respostas faladas da IA.
export type MediaType = "image" | "video" | "audio" | "myaudio" | "document";

// Envia uma mídia (foto, vídeo, áudio ou documento) pela instância própria de uma empresa.
// `fileBase64` é o conteúdo puro em base64 (sem prefixo "data:...;base64,").
export async function sendMediaAsTeam(
  token: string,
  phone: string,
  type: MediaType,
  fileBase64: string,
  options?: { caption?: string; fileName?: string; replyId?: string; isGroup?: boolean }
): Promise<{ messageid: string }> {
  const number = formatPhone(phone, options?.isGroup);

  const res = await fetch(`${UAZAPI_URL}/send/media`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({
      number,
      type,
      file: fileBase64,
      ...(options?.caption && { caption: options.caption }),
      ...(options?.fileName && { docName: options.fileName }),
      ...(options?.replyId && { replyid: options.replyId }),
    }),
    signal: AbortSignal.timeout(UAZAPI_MEDIA_TIMEOUT_MS),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Erro ao enviar mídia: ${res.status} ${body}`);
  }

  return res.json();
}

export type UazapiInstanceStatus = {
  connected: boolean;
  qrcode: string | null;
  paircode: string | null;
  profileName: string | null;
  ownerNumber: string | null;
};

function parseInstanceStatus(data: any): UazapiInstanceStatus {
  const instance = data?.instance ?? {};
  return {
    connected: Boolean(data?.status?.connected ?? instance.status === "connected"),
    qrcode: instance.qrcode || null,
    paircode: instance.paircode || null,
    profileName: instance.profileName || null,
    ownerNumber: instance.owner || null,
  };
}

// Dispara a geração de QR code / pairing code de uma instância (ou confirma que já está conectada)
export async function connectInstance(token: string): Promise<UazapiInstanceStatus> {
  const res = await fetch(`${UAZAPI_URL}/instance/connect`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({}),
    signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Erro ao conectar instância: ${res.status}`);
  return parseInstanceStatus(await res.json());
}

// Consulta o status atual da conexão (usado para polling após exibir o QR code)
export async function getInstanceStatus(token: string): Promise<UazapiInstanceStatus> {
  const res = await fetch(`${UAZAPI_URL}/instance/status`, {
    method: "GET",
    headers: { token },
    signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
  });
  if (!res.ok) return { connected: false, qrcode: null, paircode: null, profileName: null, ownerNumber: null };
  const data = await res.json().catch(() => ({}));
  if (data?.error) return { connected: false, qrcode: null, paircode: null, profileName: null, ownerNumber: null };
  return parseInstanceStatus(data);
}

// Baixa uma mídia (áudio, imagem, etc.) de uma mensagem recebida — a UazAPI já entrega
// descriptografada e pronta para download, sem precisarmos lidar com a criptografia do WhatsApp.
export async function downloadMessageMedia(token: string, messageId: string): Promise<{ fileURL: string; mimetype: string }> {
  const res = await fetch(`${UAZAPI_URL}/message/download`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({ id: messageId }),
    signal: AbortSignal.timeout(UAZAPI_MEDIA_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Erro ao baixar mídia: ${res.status}`);
  return res.json();
}

// Apaga uma mensagem já enviada "para todos" no WhatsApp real (não só no nosso banco).
// `messageId` = waMessageId (id que a UazAPI devolveu no envio original).
export async function deleteMessageOnWhatsApp(token: string, messageId: string): Promise<boolean> {
  const res = await fetch(`${UAZAPI_URL}/message/delete`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({ id: messageId }),
    signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`[whatsapp] Erro ao apagar mensagem: ${res.status} ${body}`);
    return false;
  }
  return true;
}

// Edita o texto de uma mensagem já enviada no WhatsApp real (janela de tempo definida pelo
// próprio WhatsApp, não pela UazAPI — pode falhar se a mensagem for antiga demais).
export async function editMessageOnWhatsApp(token: string, messageId: string, text: string): Promise<boolean> {
  const res = await fetch(`${UAZAPI_URL}/message/edit`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({ id: messageId, text }),
    signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`[whatsapp] Erro ao editar mensagem: ${res.status} ${body}`);
    return false;
  }
  return true;
}

// Busca a foto de perfil de um contato/chat (URL assinada da CDN do WhatsApp — expira depois
// de um tempo, nunca deve ser guardada permanentemente, só usada na hora). `chatId` é o
// número com "@s.whatsapp.net" (contato individual) ou "@g.us" (grupo).
export async function getChatProfilePicture(token: string, chatId: string): Promise<string | null> {
  try {
    const res = await fetch(`${UAZAPI_URL}/chat/find`, {
      method: "POST",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ wa_chatid: chatId }),
      signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    const chat = data?.chats?.[0];
    return chat?.imagePreview || chat?.image || null;
  } catch {
    return null;
  }
}

// Desconecta (logout) o WhatsApp da instância, sem excluir a instância — pode reconectar depois via QR code
export async function disconnectInstance(token: string): Promise<void> {
  const res = await fetch(`${UAZAPI_URL}/instance/disconnect`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({}),
    signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Erro ao desconectar instância: ${res.status}`);
}

// Exclui a instância da UazAPI definitivamente (usado ao excluir um agente/canal)
export async function deleteInstance(token: string): Promise<void> {
  const res = await fetch(`${UAZAPI_URL}/instance`, {
    method: "DELETE",
    headers: { token },
    signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.warn(`[whatsapp] Erro ao excluir instância: ${res.status} ${body}`);
  }
}

// Cria uma instância nova na UazAPI para uma empresa (multi-tenant) e retorna seu token dedicado
export async function createInstance(name: string): Promise<{ token: string; name: string }> {
  if (!UAZAPI_ADMIN_TOKEN) throw new Error("UAZAPI_ADMIN_TOKEN não configurado");

  const res = await fetch(`${UAZAPI_URL}/instance/init`, {
    method: "POST",
    headers: { "Content-Type": "application/json", admintoken: UAZAPI_ADMIN_TOKEN },
    body: JSON.stringify({ name }),
    signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Erro ao criar instância: ${res.status}`);
  const data = await res.json();
  return { token: data.token ?? data.instance?.token, name: data.name ?? data.instance?.name ?? name };
}

// Aponta o webhook da instância da empresa para o nosso endpoint do agente
export async function registerAgentWebhook(token: string, webhookUrl: string): Promise<void> {
  const res = await fetch(`${UAZAPI_URL}/webhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({
      url: webhookUrl,
      enabled: true,
      events: ["messages"],
      // "isGroupYes" excluiria mensagem de grupo antes mesmo de chegar no nosso webhook — grupo
      // agora vira conversa própria (aba Grupos no chat), precisa passar esse filtro.
      excludeMessages: ["wasSentByApi"],
      addUrlEvents: false,
      addUrlTypesMessages: false,
    }),
    signal: AbortSignal.timeout(UAZAPI_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Erro ao registrar webhook: ${res.status}`);
}

export function buildWelcomeMessage(name: string, role: "GESTOR" | "VENDEDOR" | "FUNCIONARIO", companyName?: string): string {
  if (role === "GESTOR") {
    return [
      `Olá, ${name}! 👋`,
      ``,
      `Seu cadastro na plataforma foi realizado com sucesso.`,
      companyName ? `A empresa *${companyName}* já está configurada.` : "",
      ``,
      `Acesse o painel do gestor e comece a estruturar o treinamento da sua equipe de vendas. 🚀`,
    ].filter(l => l !== undefined).join("\n");
  }

  if (role === "FUNCIONARIO") {
    return [
      `Olá, ${name}! 👋`,
      ``,
      `Bem-vindo(a) à plataforma!`,
      ``,
      `Seu acesso como funcionário foi criado. Acesse seu dashboard e comece os treinamentos personalizados para a sua equipe. 🎯`,
    ].join("\n");
  }

  return [
    `Olá, ${name}! 👋`,
    ``,
    `Bem-vindo(a) à plataforma!`,
    ``,
    `Seu perfil de vendedor foi criado. Acesse seu dashboard e comece os treinamentos personalizados para o seu segmento. 🎯`,
  ].join("\n");
}
