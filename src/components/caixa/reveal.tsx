"use client";

import { useEffect } from "react";
import "./reveal.css";

const TARGETS = "h2, h3, li, p, details, dt, dd, [data-rv]";

/**
 * Faz títulos, itens de lista e parágrafos de cada seção entrarem quando chegam na tela,
 * um depois do outro. O topo fica de fora: ele já tem a própria entrada.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const all = [...document.querySelectorAll<HTMLElement>(`main section:not(#top) :is(${TARGETS})`)].filter(
      (el) => el.getAttribute("aria-hidden") !== "true" && !el.parentElement?.closest("[inert], details"),
    );
    const set = new Set(all);
    // só o bloco de fora anima; o que está dentro dele entra junto
    const targets = all.filter((el) => {
      for (let p = el.parentElement; p && p.tagName !== "SECTION"; p = p.parentElement) if (set.has(p)) return false;
      return true;
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    for (const el of targets) {
      if (!el.hasAttribute("data-rv")) el.setAttribute("data-rv", /^H[23]$/.test(el.tagName) ? "title" : "up");
      const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => set.has(c as HTMLElement)) : [el];
      el.style.setProperty("--rv-d", `${Math.min(siblings.indexOf(el), 7) * 80}ms`);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add("is-in");
      else io.observe(el);
    }
    document.documentElement.classList.add("rv-on");

    return () => {
      io.disconnect();
      document.documentElement.classList.remove("rv-on");
    };
  }, []);

  return null;
}
