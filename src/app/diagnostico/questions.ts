// Perguntas do diagnóstico e a mensagem que segue pronta para o WhatsApp.

export const ORIGENS = ["painel", "consultoria", "diagnostico", "automatizar", "pop"] as const;
export type Origem = (typeof ORIGENS)[number];

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;
export type Utms = Partial<Record<(typeof UTM_KEYS)[number], string>>;

export const WHATSAPP_NUMBER = "5541988797899";

export const AREAS = [
  "Previdenciário",
  "Trabalhista",
  "Bancário",
  "Família",
  "Cível",
  "Tributário",
  "Empresarial",
  "Outra",
] as const;

export const EQUIPES = ["Só eu", "2 a 4", "5 a 10", "Mais de 10"] as const;

export const GARGALOS = [
  "Atendimento de leads",
  "Cobrar documento do cliente",
  "Pesquisa de jurisprudência",
  "Redação de peças",
  "Prazos e andamento",
  "Financeiro e cobrança",
  "Proposta e contrato",
] as const;

export const URGENCIAS = ["Este mês", "Próximos 3 meses", "Só pesquisando"] as const;

export type Answers = {
  nome: string;
  whatsapp: string;
  cidade: string;
  area: string;
  equipe: string;
  gargalos: string[];
  urgencia: string;
};

export function parseOrigem(value: unknown): Origem | "" {
  return typeof value === "string" && (ORIGENS as readonly string[]).includes(value)
    ? (value as Origem)
    : "";
}

export function validName(name: string) {
  return /^[\p{L}][\p{L}\s'.-]{1,79}$/u.test(name) && !/https?:|www\./i.test(name);
}

const DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38,
  41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68,
  69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95,
  96, 97, 98, 99,
]);

/** Só os dígitos, sem o 55 do país. */
export function phoneDigits(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("55") && digits.length >= 12) digits = digits.slice(2);
  return digits.slice(0, 11);
}

export function maskPhone(value: string) {
  const d = phoneDigits(value);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** DDD existente; celular com 9 na frente ou fixo de oito dígitos. */
export function validPhone(digits: string) {
  if (!/^\d{10,11}$/.test(digits)) return false;
  if (!DDDS.has(Number(digits.slice(0, 2)))) return false;
  const rest = digits.slice(2);
  return rest.length === 9 ? rest[0] === "9" : /^[2-5]/.test(rest);
}

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] ?? "";
}

/** Link do WhatsApp da Nathalia com as respostas já escritas na mensagem. */
export function whatsappLink(answers: Answers, origem: Origem | "") {
  const lines = [
    `Oi, Nathalia! Sou ${answers.nome.trim()} e quero o diagnóstico do meu escritório.`,
    "",
    `Cidade: ${answers.cidade.trim()}`,
    `Área: ${answers.area}`,
    `Equipe: ${answers.equipe}`,
    `Onde mais perco tempo: ${answers.gargalos.join("; ")}`,
    `Quando quero resolver: ${answers.urgencia}`,
  ];
  if (origem) lines.push("", `Origem: ${origem}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
