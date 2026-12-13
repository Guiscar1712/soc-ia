// Ordem das telas, títulos e validação de cada pergunta do diagnóstico.

import { knownCity } from "./city";
import type { Title } from "./fields";
import {
  AREAS,
  type Answers,
  EQUIPES,
  GARGALOS,
  type Origem,
  URGENCIAS,
  phoneDigits,
  validName,
  validPhone,
} from "./questions";

export type StepId = "nome" | "whatsapp" | "cidade" | "area" | "equipe" | "gargalos" | "urgencia";
export type ChoiceId = Exclude<StepId, "nome" | "whatsapp" | "cidade">;

export const STEPS: StepId[] = [
  "nome",
  "whatsapp",
  "cidade",
  "area",
  "equipe",
  "gargalos",
  "urgencia",
];

export const CHOICES: Record<ChoiceId, readonly string[]> = {
  area: AREAS,
  equipe: EQUIPES,
  gargalos: GARGALOS,
  urgencia: URGENCIAS,
};

export const TITLES: Record<Exclude<StepId, "nome">, Title> = {
  whatsapp: ["Qual é o seu ", "WhatsApp", "?"],
  cidade: ["Em qual ", "cidade", " fica o escritório?"],
  area: ["Qual é a sua ", "área principal", " de atuação?"],
  equipe: ["Quantas ", "pessoas", " trabalham no escritório?"],
  gargalos: ["Onde você mais ", "perde tempo", " hoje?"],
  urgencia: ["Quando quer ", "resolver", " isso?"],
};

const PADRAO: Title = ["", "Diagnóstico", " do seu escritório"];

export const OPENING: Record<Origem | "", Title> = {
  painel: ["Vamos ver os ", "números", " do seu escritório?"],
  automatizar: ["Vamos ver o que dá para ", "automatizar", " no seu escritório?"],
  consultoria: PADRAO,
  diagnostico: PADRAO,
  pop: PADRAO,
  "": PADRAO,
};

export const EMPTY: Answers = {
  nome: "",
  whatsapp: "",
  cidade: "",
  area: "",
  equipe: "",
  gargalos: [],
  urgencia: "",
};

export function isChoice(id: StepId): id is ChoiceId {
  return id !== "nome" && id !== "whatsapp" && id !== "cidade";
}

export function problem(id: StepId, a: Answers) {
  if (id === "nome") return validName(a.nome.trim()) ? "" : "Escreva o seu nome.";
  if (id === "whatsapp") {
    return validPhone(phoneDigits(a.whatsapp)) ? "" : "Confira o DDD e o número.";
  }
  if (id === "cidade") {
    return knownCity(a.cidade.trim()) ? "" : "Escolha a cidade na lista.";
  }
  if (id === "gargalos") return a.gargalos.length > 0 ? "" : "Marque pelo menos uma.";
  return a[id] ? "" : "Escolha uma opção.";
}
