// Conversa da página com /api/diagnostico. Nada aqui pode travar o lead: se a gravação
// falhar, ele segue para o WhatsApp do mesmo jeito.

import { type Answers, type Origem, type Utms, phoneDigits } from "./questions";

/** receivedAt é o relógio do navegador; issuedAt é o do servidor e só serve para a assinatura. */
export type Challenge = { issuedAt: number; nonce: string; signature: string; receivedAt: number };

const MIN_AGE_MS = 3300;
const MAX_AGE_MS = 50 * 60 * 1000;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const API = "/api/diagnostico";

/** Pede o desafio assinado assim que a página abre. */
export async function fetchChallenge(): Promise<Challenge | null> {
  try {
    const response = await fetch(API, { cache: "no-store" });
    if (!response.ok) return null;
    const data = (await response.json()) as Partial<Challenge>;
    if (typeof data.issuedAt !== "number" || !data.nonce || !data.signature) return null;
    return {
      issuedAt: data.issuedAt,
      nonce: data.nonce,
      signature: data.signature,
      receivedAt: Date.now(),
    };
  } catch {
    return null;
  }
}

/** Grava as respostas e devolve o recibo usado para marcar o clique no WhatsApp. */
export async function saveAnswers(
  answers: Answers,
  origem: Origem | "",
  utms: Utms,
  trap: string,
  prepared: Challenge | null,
): Promise<string | null> {
  try {
    // Desafio vencido (aba aberta há muito tempo) ou ausente: pede outro.
    let challenge = prepared;
    if (!challenge || Date.now() - challenge.receivedAt > MAX_AGE_MS) {
      challenge = await fetchChallenge();
    }
    if (!challenge) return null;
    // O servidor recusa desafio com menos de 3 segundos.
    const early = challenge.receivedAt + MIN_AGE_MS - Date.now();
    if (early > 0) await wait(early);

    const response = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        ...answers,
        nome: answers.nome.trim(),
        whatsapp: phoneDigits(answers.whatsapp),
        cidade: answers.cidade.trim(),
        origem,
        utms,
        extra: trap,
        issuedAt: challenge.issuedAt,
        nonce: challenge.nonce,
        signature: challenge.signature,
      }),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { recibo?: string };
    return data.recibo ?? null;
  } catch {
    return null;
  }
}

export function markWhatsappClick(recibo: string) {
  void fetch(API, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    body: JSON.stringify({ recibo }),
  }).catch(() => undefined);
}
