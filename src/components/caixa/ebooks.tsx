"use client";

import { useState } from "react";
import type { Ebook } from "./content";

/** Os materiais em lista: o nome grande, a promessa à vista e o que tem dentro ao abrir. */
export function Ebooks({ items }: { items: Ebook[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  return (
    <ul className="border-b border-ink/15">
      {items.map((e) => {
        const on = open === e.id;
        return (
          <li key={e.id} className="border-t border-ink/15">
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? null : e.id)}
              className="group flex w-full cursor-pointer items-center gap-4 py-6 text-left md:gap-8 md:py-7"
            >
              <span className="flex-1">
                <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236]">{e.group}</span>
                <span
                  className={`mt-2 block font-display text-[clamp(1.5rem,3.6vw,2.9rem)] font-semibold uppercase leading-[0.98] tracking-[-0.035em] transition-colors duration-300 ${
                    on ? "text-ink" : "text-ink/45 group-hover:text-ink"
                  }`}
                >
                  {e.name}
                </span>
                <span className="mt-2 block text-[16px] leading-snug text-[#5f5348] md:text-[17px]">{e.promise}</span>
              </span>
              <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5f5348] sm:block">
                {e.pages} páginas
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
                <div className="grid gap-6 pb-9 md:grid-cols-12 md:gap-12">
                  <p className="text-[17px] font-light leading-relaxed text-[#5f5348] md:col-span-5">
                    {e.about}
                    <span className="mt-3 block font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236] sm:hidden">
                      {e.pages} páginas
                    </span>
                  </p>
                  <ul className="md:col-span-7">
                    {e.items.map((item) => (
                      <li key={item} className="flex gap-4 border-t border-ink/15 py-3.5 text-[16px] leading-relaxed text-ink/85">
                        <span className="mt-[0.7em] h-px w-4 shrink-0 bg-bronze" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
