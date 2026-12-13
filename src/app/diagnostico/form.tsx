"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { CityField } from "./city";
import Link from "next/link";
import { Wordmark } from "@/components/caixa/parts";
import { Arrow, BackIcon, ChoiceList, Heading, Hint } from "./fields";
import {
  type Answers,
  type Origem,
  type Utms,
  firstName,
  maskPhone,
  whatsappLink,
} from "./questions";
import { fetchChallenge, markWhatsappClick, saveAnswers } from "./save";
import { CHOICES, EMPTY, OPENING, STEPS, TITLES, isChoice, problem } from "./steps";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function DiagnosticoForm({ origem, utms }: { origem: Origem | ""; utms: Utms }) {
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [step, setStep] = useState(0);
  const [back, setBack] = useState(false);
  const [error, setError] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tracked = useRef(false);
  const [trap, setTrap] = useState("");
  const challenge = useRef<ReturnType<typeof fetchChallenge> | null>(null);
  const receipt = useRef<Promise<string | null> | null>(null);
  const saved = useRef("");

  // O desafio assinado é pedido quando a página abre e usado uma vez, no envio.
  useEffect(() => {
    challenge.current = fetchChallenge();
  }, []);

  const done = step >= STEPS.length;
  const id = STEPS[Math.min(step, STEPS.length - 1)];
  const title = id === "nome" ? OPENING[origem] : TITLES[id];
  const options = isChoice(id) ? CHOICES[id] : null;

  // Leva o foco para a tela nova. Na primeira tela do celular o teclado não sobe sozinho.
  useEffect(() => {
    const first = !mounted.current;
    mounted.current = true;
    if (first && !window.matchMedia("(pointer: fine)").matches) return;
    const target =
      stage.current?.querySelector<HTMLElement>("[data-autofocus]") ??
      stage.current?.querySelector<HTMLElement>("h1");
    target?.focus({ preventScroll: true });
  }, [step]);

  useEffect(
    () => () => {
      if (pending.current) clearTimeout(pending.current);
    },
    [],
  );

  function advance(current: Answers = answers) {
    if (done) return;
    // Cancela o avanço automático agendado, para a mesma tela não avançar duas vezes.
    if (pending.current) clearTimeout(pending.current);
    const message = problem(id, current);
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setBack(false);
    setStep(step + 1);
    // Última resposta: grava antes de a pessoa ir para o WhatsApp. Se ela voltar e corrigir
    // alguma coisa, grava de novo, com um desafio novo (cada um vale uma vez).
    const key = JSON.stringify(current);
    if (step === STEPS.length - 1 && key !== saved.current) {
      saved.current = key;
      const token = challenge.current ?? fetchChallenge();
      challenge.current = null;
      receipt.current = token.then((value) => saveAnswers(current, origem, utms, trap, value));
      void receipt.current.then(() => {
        challenge.current = fetchChallenge();
      });
    }
  }

  function goBack() {
    if (step === 0) return;
    if (pending.current) clearTimeout(pending.current);
    setError("");
    setBack(true);
    setStep(step - 1);
  }

  function pick(option: string) {
    if (!isChoice(id) || done) return;
    setError("");
    if (id === "gargalos") {
      const has = answers.gargalos.includes(option);
      setAnswers({
        ...answers,
        gargalos: has
          ? answers.gargalos.filter((item) => item !== option)
          : [...answers.gargalos, option],
      });
      return;
    }
    const next = { ...answers, [id]: option };
    setAnswers(next);
    // Escolha única avança sozinha, com tempo para a marcação aparecer.
    if (pending.current) clearTimeout(pending.current);
    pending.current = setTimeout(() => advance(next), 260);
  }

  // Enter avança fora dos campos; as letras A, B, C… escolhem a opção.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (done || event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "BUTTON" || tag === "A") return;
      if (event.key === "Enter") {
        event.preventDefault();
        advance();
        return;
      }
      if (options && /^[a-z]$/i.test(event.key)) {
        const option = options[event.key.toLowerCase().charCodeAt(0) - 97];
        if (option) {
          event.preventDefault();
          pick(option);
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    advance();
  }

  function trackLead() {
    // O clique vale para o registro mais recente; o servidor só marca a primeira vez.
    void receipt.current?.then((recibo) => {
      if (recibo) markWhatsappClick(recibo);
    });
    if (tracked.current) return;
    tracked.current = true;
    window.fbq?.("track", "Lead", {
      content_name: "Diagnóstico do escritório",
      origem: origem || "direto",
    });
  }

  const progress = Math.round((Math.min(step, STEPS.length) / STEPS.length) * 100);

  return (
    <main className="diag-shell">
      <div
        className="diag-progress"
        role="progressbar"
        aria-label="Progresso do diagnóstico"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <span style={{ width: `${progress}%` }} />
      </div>

      <header className="diag-top">
        <Link href="/links" aria-label="SÓC.IA, ir para os links">
          <Wordmark />
        </Link>
      </header>

      {done ? (
        <div className="diag-stage">
          <div className="diag-step" ref={stage} data-final>
            <div className="diag-eyebrow">
              <button className="diag-back" type="button" onClick={goBack}>
                <BackIcon />
                Voltar
              </button>
              <p>Diagnóstico pronto</p>
            </div>
            <h1 className="diag-title" tabIndex={-1}>
              Pronto, <span className="accent">{firstName(answers.nome)}</span>. Agora é só me
              chamar no WhatsApp.
            </h1>
            <Hint>Suas respostas já vão escritas na mensagem. É só enviar.</Hint>
            <div className="diag-actions">
              <a
                className="diag-btn"
                data-autofocus
                href={whatsappLink(answers, origem)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackLead}
              >
                Continuar no WhatsApp <Arrow />
              </a>
            </div>
          </div>
        </div>
      ) : (
        <form className="diag-stage" onSubmit={onSubmit} noValidate>
          <div className="diag-step" key={id} ref={stage} data-back={back || undefined}>
            <div className="diag-eyebrow">
              {step > 0 ? (
                <button className="diag-back" type="button" onClick={goBack}>
                  <BackIcon />
                  Voltar
                </button>
              ) : null}
              <p aria-label={`Pergunta ${step + 1} de ${STEPS.length}`}>
                Pergunta <b>{String(step + 1).padStart(2, "0")}</b> de{" "}
                {String(STEPS.length).padStart(2, "0")}
              </p>
            </div>
            <Heading title={title} id="diag-q" />

            {id === "nome" ? (
              <>
                <Hint>São 7 perguntas, uma por vez. Para começar, como você se chama?</Hint>
                <input
                  className="diag-input"
                  data-autofocus
                  type="text"
                  name="name"
                  autoComplete="name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  maxLength={80}
                  placeholder="Seu nome"
                  aria-labelledby="diag-q"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "diag-error" : undefined}
                  value={answers.nome}
                  onChange={(event) => {
                    setAnswers({ ...answers, nome: event.target.value });
                    if (error) setError("");
                  }}
                />
              </>
            ) : null}

            {id === "whatsapp" ? (
              <>
                <Hint>
                  Com DDD. Ao continuar, você autoriza o contato pelo WhatsApp sobre o
                  diagnóstico. Veja a{" "}
                  <a href="/privacidade" target="_blank" rel="noopener noreferrer">
                    política de privacidade
                  </a>
                  .
                </Hint>
                <input
                  className="diag-input"
                  data-autofocus
                  type="tel"
                  name="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  enterKeyHint="next"
                  placeholder="(11) 91234-5678"
                  aria-labelledby="diag-q"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "diag-error" : undefined}
                  value={answers.whatsapp}
                  onChange={(event) => {
                    setAnswers({ ...answers, whatsapp: maskPhone(event.target.value) });
                    if (error) setError("");
                  }}
                />
              </>
            ) : null}

            {id === "cidade" ? (
              <CityField
                value={answers.cidade}
                invalid={Boolean(error)}
                describedBy={error ? "diag-error" : undefined}
                onType={(text) => {
                  setAnswers({ ...answers, cidade: text });
                  if (error) setError("");
                }}
                onSelect={(city) => {
                  const next = { ...answers, cidade: city };
                  setAnswers(next);
                  setError("");
                  if (pending.current) clearTimeout(pending.current);
                  pending.current = setTimeout(() => advance(next), 260);
                }}
              />
            ) : null}

            {options && isChoice(id) ? (
              <>
                {id === "gargalos" ? <Hint>Marque quantas quiser.</Hint> : null}
                <ChoiceList
                  options={options}
                  multi={id === "gargalos"}
                  labelledBy="diag-q"
                  selected={id === "gargalos" ? answers.gargalos : [answers[id]]}
                  onPick={pick}
                />
              </>
            ) : null}

            {/* Campo invisível para barrar robôs. Pessoas não veem nem alcançam pelo teclado. */}
            <div className="diag-trap" aria-hidden="true">
              <label>
                Não preencha este campo
                <input
                  type="text"
                  name="diag-extra"
                  tabIndex={-1}
                  autoComplete="off"
                  data-1p-ignore
                  data-lpignore="true"
                  data-bwignore
                  data-form-type="other"
                  value={trap}
                  onChange={(event) => setTrap(event.target.value)}
                />
              </label>
            </div>

            <p className="diag-error" id="diag-error" role="alert">
              {error}
            </p>

            <div className="diag-actions">
              <button className="diag-btn" type="submit">
                Continuar <Arrow />
              </button>
              <span className="diag-enter">ou aperte Enter</span>
            </div>
          </div>
        </form>
      )}

    </main>
  );
}
