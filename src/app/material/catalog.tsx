"use client";

import Image from "next/image";
import { useState } from "react";
import type { Material } from "./materials";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M5 19 19 5M9 5h10v10" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

/** A biblioteca: nomes grandes em lista; o material aberto mostra problema, entrega, ganho e download. */
export function Catalog({ items }: { items: Material[] }) {
  const kinds = [...new Set(items.map((m) => m.kind))];
  const [kind, setKind] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const shown = kind ? items.filter((m) => m.kind === kind) : items;

  return (
    <div>
      {kinds.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por frente">
          {[null, ...kinds].map((k) => (
            <button
              key={k ?? "todos"}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`min-h-11 rounded-full border px-5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                kind === k ? "border-ink bg-ink text-[#efe9e1]" : "border-ink/25 text-[#5f5348] hover:border-ink"
              }`}
            >
              {k ?? "Todos"}
            </button>
          ))}
        </div>
      )}

      <ul className="border-b border-ink/15">
        {shown.map((m, i) => {
          const on = open === m.id;
          return (
            <li key={m.id} id={m.id} className="scroll-mt-24 border-t border-ink/15">
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? null : m.id)}
                className="group flex w-full cursor-pointer items-center gap-4 py-6 text-left md:gap-8 md:py-8"
              >
                <span className="w-6 font-mono text-xs text-[#9a6236] md:w-7">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span
                    className={`block font-display text-[clamp(1.7rem,4.6vw,3.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em] transition-colors duration-300 ${
                      on ? "text-ink" : "text-ink/45 group-hover:text-ink"
                    }`}
                  >
                    {m.name}
                  </span>
                  <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-[#5f5348] sm:hidden">
                    {m.kind} · grátis
                  </span>
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[#5f5348] sm:block">
                  {m.kind} · grátis
                </span>
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/25 text-xl transition-transform duration-300 ${
                    on ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out)] ${
                  on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden" inert={!on}>
                  <div className="grid gap-10 pb-10 md:grid-cols-12 md:gap-14 md:pl-[3.75rem]">
                    <div className="md:col-span-7">
                      <p className="hook text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.12]">
                        {m.title} {m.hook}
                      </p>
                      <dl className="mt-7 border-b border-ink/15">
                        {[
                          ["O problema", m.problem],
                          ["O que você leva", m.lead],
                          ["O que muda", m.gain],
                        ].map(([term, text]) => (
                          <div key={term} className="grid gap-1.5 border-t border-ink/15 py-5 md:grid-cols-[9.5rem_1fr] md:gap-6">
                            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236]">{term}</dt>
                            <dd className="text-[17px] font-light leading-relaxed text-[#5f5348]">{text}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="md:col-span-5">
                      {m.image && (
                        <Image
                          src={m.image.src}
                          alt={m.image.alt}
                          width={m.image.width}
                          height={m.image.height}
                          sizes="(min-width: 768px) 320px, 70vw"
                          className="mx-auto mb-6 h-auto w-[min(70vw,20rem)]"
                        />
                      )}
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236]">Como usar</p>
                      <ol className="mt-4">
                        {m.steps.map(([title, body], n) => (
                          <li key={title} className="flex gap-4 border-t border-ink/15 py-4">
                            <span className="font-display text-xl font-semibold text-bronze">{n + 1}</span>
                            <span>
                              <span className="block font-display text-[17px] font-semibold uppercase tracking-[-0.01em]">
                                {title}
                              </span>
                              <span className="mt-1 block text-[15px] leading-relaxed text-[#5f5348]">{body}</span>
                            </span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-6 flex flex-col gap-3">
                        {m.href ? (
                          <a
                            href={m.href}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-[4px] bg-ink px-7 font-display text-[15px] font-bold uppercase text-[#efe9e1] transition-colors hover:bg-[#2f201b]"
                          >
                            {m.cta ?? "Baixar grátis"} <Arrow />
                          </a>
                        ) : (
                          <span className="inline-flex min-h-14 items-center justify-center rounded-[4px] border border-ink/25 px-7 font-display text-[15px] font-bold uppercase text-ink/55">
                            Download em breve
                          </span>
                        )}
                        <span className="text-sm text-[#5f5348]">{m.requires}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
