// Proteções da rota do diagnóstico. Só roda no servidor.
// Origem do pedido, limite por IP, desafio assinado com validade e recibo assinado.

// Trava de compilação: se um arquivo do navegador importar este módulo, o build falha.
import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const WINDOW_MS = 10 * 60 * 1000;
const MIN_AGE_MS = 3000;
const MAX_AGE_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();
const usedNonces = new Map<string, number>();

function secret() {
  return process.env.LEADS_SIGNING_SECRET || "";
}

export function guardConfigured() {
  return secret().length >= 16;
}

function sign(scope: string, payload: string) {
  return createHmac("sha256", secret()).update(`${scope}:${payload}`).digest("base64url");
}

function matches(scope: string, payload: string, signature: string) {
  const expected = Buffer.from(sign(scope, payload));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export function clientIp(request: Request) {
  // Na Vercel estes cabeçalhos são escritos pela plataforma, não pelo visitante.
  const trusted =
    request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-real-ip");
  if (trusted) return trusted.split(",")[0]?.trim() || "unknown";
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

/** O IP nunca é gravado: só um resumo com chave, que serve para limitar abuso. */
export function ipHash(request: Request) {
  return sign("ip", clientIp(request)).slice(0, 32);
}

export function isRateLimited(key: string, max: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    const oldest = hits.keys().next().value;
    if (oldest) hits.delete(oldest);
  }
  return false;
}

/** Aceita só pedidos feitos pela própria página, no mesmo domínio. */
export function browserRequest(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;
  if (fetchSite && fetchSite !== "same-origin") return false;

  let originMatches = false;
  if (origin) {
    try {
      originMatches = new URL(origin).host === host;
    } catch {
      return false;
    }
    if (!originMatches) return false;
  }
  return Boolean(fetchSite || originMatches);
}

export function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F​-‍﻿]/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, max);
}

/** Desafio entregue quando a página abre: prova que o envio veio de uma visita real. */
export function issueChallenge() {
  const issuedAt = Date.now();
  const nonce = randomBytes(16).toString("base64url");
  return { issuedAt, nonce, signature: sign("challenge", `${issuedAt}.${nonce}`) };
}

/** Vale uma vez, depois de 3 segundos e por até 1 hora. */
export function checkChallenge(issuedAt: unknown, nonce: string, signature: string) {
  const now = Date.now();
  if (typeof issuedAt !== "number" || !Number.isSafeInteger(issuedAt)) return false;
  if (now - issuedAt < MIN_AGE_MS || now - issuedAt > MAX_AGE_MS) return false;
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(nonce)) return false;
  if (!matches("challenge", `${issuedAt}.${nonce}`, signature)) return false;

  for (const [key, expiry] of usedNonces) {
    if (expiry <= now) usedNonces.delete(key);
  }
  if (usedNonces.has(nonce)) return false;
  usedNonces.set(nonce, issuedAt + MAX_AGE_MS);
  if (usedNonces.size > 5000) {
    const oldest = usedNonces.keys().next().value;
    if (oldest) usedNonces.delete(oldest);
  }
  return true;
}

/** Recibo do envio: só quem recebeu consegue marcar o clique no WhatsApp daquele registro. */
export function makeReceipt(id: string) {
  return `${id}.${sign("receipt", id)}`;
}

export function readReceipt(receipt: string) {
  const [id, signature] = receipt.split(".");
  if (!id || !signature) return null;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) return null;
  return matches("receipt", id, signature) ? id : null;
}
