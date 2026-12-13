import { NextResponse } from "next/server";
import {
  AREAS,
  EQUIPES,
  GARGALOS,
  URGENCIAS,
  UTM_KEYS,
  parseOrigem,
  phoneDigits,
  validName,
  validPhone,
} from "@/app/diagnostico/questions";
import {
  browserRequest,
  checkChallenge,
  clean,
  clientIp,
  guardConfigured,
  ipHash,
  isRateLimited,
  issueChallenge,
  makeReceipt,
  readReceipt,
} from "@/lib/diagnostico/guard";
import { markWhatsappClick, saveDiagnostico } from "@/lib/diagnostico/store";
import { leadsConfigured } from "@/lib/leads-db";
import cidades from "../../../../public/diagnostico/cidades.json";

export const dynamic = "force-dynamic";

const CIDADES = new Set(cidades as string[]);
const MAX_BODY = 4000;
const ALLOWED = new Set([
  "nome",
  "whatsapp",
  "cidade",
  "area",
  "equipe",
  "gargalos",
  "urgencia",
  "origem",
  "utms",
  "extra",
  "issuedAt",
  "nonce",
  "signature",
]);

type Body = { ok: boolean; issuedAt?: number; nonce?: string; signature?: string; recibo?: string };

function json(body: Body, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}

// As respostas de erro não dizem o motivo: quem tenta abusar não aprende o que foi barrado.
const refuse = (status: number) => json({ ok: false }, status);

function oneOf(value: unknown, options: readonly string[]) {
  return typeof value === "string" && options.includes(value) ? value : "";
}

/** Lê o corpo como objeto JSON pequeno, ou devolve o status do erro. */
async function readBody(request: Request, max: number) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) return 415;
  if (Number(request.headers.get("content-length") ?? 0) > max) return 413;
  let text: string;
  try {
    text = await request.text();
  } catch {
    return 400;
  }
  if (text.length > max) return 413;
  try {
    const body: unknown = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body)) return 400;
    return body as Record<string, unknown>;
  } catch {
    return 400;
  }
}

/** Entrega o desafio assinado quando a página abre. */
export async function GET(request: Request) {
  // Navegadores antigos não mandam Origin nem Sec-Fetch-Site num GET da própria página.
  // O desafio sozinho não grava nada: o envio continua exigindo origem e assinatura.
  const bare = !request.headers.get("origin") && !request.headers.get("sec-fetch-site");
  if (!bare && !browserRequest(request)) return refuse(403);
  if (!guardConfigured()) return refuse(503);
  if (isRateLimited(`desafio:${clientIp(request)}`, 20)) return refuse(429);
  return json({ ok: true, ...issueChallenge() });
}

/** Grava o diagnóstico. */
export async function POST(request: Request) {
  if (!browserRequest(request)) return refuse(403);
  if (!guardConfigured() || !leadsConfigured()) return refuse(503);

  const raw = await readBody(request, MAX_BODY);
  if (typeof raw === "number") {
    console.error("[diagnostico] corpo recusado", raw);
    return refuse(raw);
  }
  if (Object.keys(raw).some((key) => !ALLOWED.has(key))) {
    console.error("[diagnostico] campo fora da lista");
    return refuse(400);
  }

  // Campo invisível: quem preenche costuma ser robô, mas um preenchedor automático de senha
  // também pode cair nele. O registro é gravado e marcado como suspeito, nunca descartado.
  const suspeito = Boolean(clean(raw.extra, 200));

  if (isRateLimited(`envio:${clientIp(request)}`, 5)) {
    console.error("[diagnostico] envio barrado pelo limite por IP");
    return refuse(429);
  }
  const nonce = clean(raw.nonce, 64);
  if (!checkChallenge(raw.issuedAt, nonce, clean(raw.signature, 128))) {
    console.error("[diagnostico] desafio inválido, vencido ou repetido");
    return refuse(400);
  }

  const nome = clean(raw.nome, 80);
  const whatsapp = typeof raw.whatsapp === "string" ? phoneDigits(raw.whatsapp) : "";
  const cidade = clean(raw.cidade, 80);
  const area = oneOf(raw.area, AREAS);
  const equipe = oneOf(raw.equipe, EQUIPES);
  const urgencia = oneOf(raw.urgencia, URGENCIAS);
  const gargalos = Array.isArray(raw.gargalos)
    ? GARGALOS.filter((option) => (raw.gargalos as unknown[]).includes(option))
    : [];

  const invalid = [
    !validName(nome) && "nome",
    !validPhone(whatsapp) && "whatsapp",
    !CIDADES.has(cidade) && "cidade",
    !area && "area",
    !equipe && "equipe",
    !urgencia && "urgencia",
    gargalos.length === 0 && "gargalos",
  ].filter(Boolean);
  if (invalid.length > 0) {
    // Só o nome do campo, nunca o valor: serve para achar divergência entre página e servidor.
    console.error("[diagnostico] validação recusou", invalid.join(","));
    return refuse(400);
  }

  const rawUtms =
    raw.utms && typeof raw.utms === "object" && !Array.isArray(raw.utms)
      ? (raw.utms as Record<string, unknown>)
      : {};
  const utms: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = clean(rawUtms[key], 150);
    if (value) utms[key] = value;
  }

  try {
    const id = await saveDiagnostico({
      nome,
      whatsapp,
      cidade,
      area,
      equipe,
      gargalos: [...gargalos],
      urgencia,
      origem: parseOrigem(raw.origem),
      utms,
      ipHash: ipHash(request),
      nonce,
      suspeito,
    });
    // Sem id, o banco recusou (limite de envios ou desafio repetido); a resposta é a mesma.
    if (!id) console.error("[diagnostico] envio recusado pelo banco (limite ou desafio repetido)");
    return json(id ? { ok: true, recibo: makeReceipt(id) } : { ok: true });
  } catch (cause) {
    console.error("[diagnostico] falha ao gravar", cause instanceof Error ? cause.name : "erro");
    return refuse(502);
  }
}

/** Marca que a pessoa abriu o WhatsApp. Só vale com o recibo assinado do próprio envio. */
export async function PATCH(request: Request) {
  if (!browserRequest(request)) return refuse(403);
  if (!guardConfigured() || !leadsConfigured()) return refuse(503);
  if (isRateLimited(`clique:${clientIp(request)}`, 20)) return refuse(429);

  const raw = await readBody(request, 400);
  if (typeof raw === "number") return refuse(raw);
  const keys = Object.keys(raw);
  if (keys.length !== 1 || keys[0] !== "recibo") return refuse(400);

  const id = readReceipt(clean(raw.recibo, 120));
  if (!id) return refuse(400);

  try {
    await markWhatsappClick(id);
  } catch (cause) {
    console.error("[diagnostico] falha ao marcar clique", cause instanceof Error ? cause.name : "erro");
    return refuse(502);
  }
  return json({ ok: true });
}
