"use client";

import { useState } from "react";

const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * As skills como índice: os nomes empilhados à esquerda e, à direita, o que a skill escolhida faz.
 * No celular o texto abre embaixo do nome tocado.
 */
export function Skills({ items }: { items: readonly (readonly [string, string])[] }) {
  const [index, setIndex] = useState(0);
  const [, what] = items[index];

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-16">
      <ul className="md:col-span-7">
        {items.map(([name, text], i) => {
          const on = i === index;
          return (
            <li key={name}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                className="group flex min-h-11 w-full cursor-pointer items-baseline gap-4 py-1.5 text-left md:gap-6 md:py-1"
              >
                <span
                  className={`w-6 shrink-0 font-mono text-[11px] tracking-[0.18em] transition-colors duration-300 ${
                    on ? "text-bronze" : "text-[#efe9e1]/30"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-display text-[clamp(1.6rem,3.5vw,3rem)] font-semibold uppercase leading-[1.02] tracking-[-0.04em] transition-colors duration-300 ${
                    on ? "text-[#efe9e1]" : "text-[#efe9e1]/30 group-hover:text-[#efe9e1]/60"
                  }`}
                >
                  {name}
                </span>
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out)] md:hidden ${
                  on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <p className="overflow-hidden pl-10 text-[16px] leading-relaxed text-[#e2c9a0]">
                  <span className="block pb-4 pt-1">{cap(text)}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hidden md:col-span-5 md:block">
        <div className="sticky top-24 border-l border-bronze/60 pl-8" aria-live="polite">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-bronze">
            {String(index + 1).padStart(2, "0")} de {String(items.length).padStart(2, "0")} · o que ela faz
          </p>
          <p key={index} className="rise mt-6 min-h-[9.5rem] text-[clamp(1.35rem,2vw,1.8rem)] font-light leading-[1.3] text-[#efe9e1]">
            {cap(what)}
          </p>
          <p className="mt-6 text-[15px] leading-relaxed text-[#efe9e1]/55">
            Vem com arquivo de instalação e guia de uso. Você confere o resultado antes de usar.
          </p>
        </div>
      </div>
    </div>
  );
}
