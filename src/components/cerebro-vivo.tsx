"use client";

import { useEffect, useRef } from "react";

/**
 * Cérebro vivo: o grafo de notas do escritório (manual da marca, cap. 09).
 * Cada ponto é uma nota, cada linha uma ligação. Só bronze, dourado de luz,
 * creme e cinza quente sobre preto tinta. Nunca atrás de rosto ou título.
 */

const HUBS = [
  { name: "Procedimentos", x: 0.44, y: 0.3 },
  { name: "Teses", x: 0.06, y: 0.66 },
  { name: "Padrões de peças", x: 0.07, y: 0.02 },
  { name: "Decisões", x: -0.38, y: 0.52 },
  { name: "Aprendizados", x: -0.68, y: 0.28 },
  { name: "Petições", x: -0.56, y: -0.14 },
  { name: "Jurisprudência", x: -0.36, y: -0.52 },
  { name: "Clientes", x: 0.0, y: -0.6 },
  { name: "Processos", x: 0.36, y: -0.42 },
  { name: "Atas e pautas", x: 0.66, y: -0.1 },
] as const;

/** Ligações entre núcleos, como no manual. */
const HUB_LINKS: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 9], [1, 4], [1, 6], [1, 8],
  [2, 5], [2, 7], [2, 9], [3, 6], [3, 7], [4, 5], [4, 6], [5, 6], [5, 7],
];

const BRONZE = "199,132,74";
const OURO = "226,201,160";
const CREME = "237,232,225";
const CINZA = "168,150,132";
const HUB_COLORS = [BRONZE, OURO, CREME, BRONZE, CINZA, OURO, BRONZE, CREME, OURO, CINZA];

type Node = {
  hub: number;
  /** posição relativa ao núcleo, em raios */
  ox: number;
  oy: number;
  r: number;
  color: string;
  phase: number;
  parent: number;
  x: number;
  y: number;
};

/** Gerador determinístico: o grafo é o mesmo em toda visita. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function buildNodes(perHub: number) {
  const rnd = seeded(2027);
  const nodes: Node[] = HUBS.map((_, i) => ({
    hub: i, ox: 0, oy: 0, r: 3.4, color: HUB_COLORS[i], phase: rnd() * 6.28, parent: -1, x: 0, y: 0,
  }));
  HUBS.forEach((_, h) => {
    for (let i = 0; i < perHub; i++) {
      const a = (i / perHub) * 6.283 + rnd() * 0.5;
      const d = 0.34 + rnd() * 0.66;
      const idx = nodes.length;
      const color = rnd() < 0.72 ? HUB_COLORS[h] : rnd() < 0.5 ? CREME : CINZA;
      nodes.push({
        hub: h, ox: Math.cos(a) * d, oy: Math.sin(a) * d, r: 0.9 + rnd() * 0.9,
        color, phase: rnd() * 6.28, parent: h, x: 0, y: 0,
      });
      // algumas notas puxam duas ou três notas filhas, como no Obsidian
      if (d > 0.72 && rnd() < 0.3) {
        const kids = 2 + Math.floor(rnd() * 2);
        for (let k = 0; k < kids; k++) {
          const ka = a + (k - (kids - 1) / 2) * 0.32;
          const kd = d + 0.24 + rnd() * 0.14;
          nodes.push({
            hub: h, ox: Math.cos(ka) * kd, oy: Math.sin(ka) * kd, r: 0.8 + rnd() * 0.5,
            color, phase: rnd() * 6.28, parent: idx, x: 0, y: 0,
          });
        }
      }
    }
  });
  return nodes;
}

export function CerebroVivo({
  className = "",
  labels = true,
}: {
  className?: string;
  labels?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let visible = true;
    let hover = -1;
    let glow: number[] = HUBS.map(() => 0);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = buildNodes(w < 520 ? 16 : 28);
      draw(performance.now());
    };

    const place = (t: number) => {
      const cx = w / 2;
      const cy = h / 2;
      const sx = w * 0.41;
      const sy = h * 0.36;
      const ring = Math.min(w * 0.12, h * 0.24);
      const drift = reduced ? 0 : 1;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const hub = HUBS[n.hub];
        const wob = n.parent === -1 ? 2.2 : 1.4;
        n.x = cx + hub.x * sx + n.ox * ring + Math.sin(t / 2600 + n.phase) * wob * drift;
        n.y = cy + hub.y * sy + n.oy * ring + Math.cos(t / 3100 + n.phase) * wob * drift;
      }
    };

    function draw(t: number) {
      if (!ctx || !nodes.length || !w) return;
      place(t);
      ctx.clearRect(0, 0, w, h);

      // ligações entre núcleos
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = `rgba(${CINZA},0.2)`;
      ctx.beginPath();
      for (const [a, b] of HUB_LINKS) {
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
      }
      ctx.stroke();

      // ligações nota → núcleo (ou nota mãe)
      for (let i = HUBS.length; i < nodes.length; i++) {
        const n = nodes[i];
        const p = nodes[n.parent];
        const lit = glow[n.hub];
        ctx.strokeStyle = `rgba(${n.color},${0.13 + lit * 0.3})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
      }

      // notas
      for (let i = HUBS.length; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = `rgba(${n.color},${0.78 + glow[n.hub] * 0.22})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, 6.283);
        ctx.fill();
      }

      // núcleos, com halo de luz
      for (let i = 0; i < HUBS.length; i++) {
        const n = nodes[i];
        const lit = glow[i];
        const halo = 15 + lit * 12;
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, halo);
        g.addColorStop(0, `rgba(${n.color},${0.34 + lit * 0.3})`);
        g.addColorStop(1, `rgba(${n.color},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, halo, 0, 6.283);
        ctx.fill();
        ctx.fillStyle = `rgb(${n.color})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + lit * 1.2, 0, 6.283);
        ctx.fill();
      }

      if (labels) {
        const size = w < 520 ? 9.5 : 12;
        ctx.font = `400 ${size}px Inter, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        for (let i = 0; i < HUBS.length; i++) {
          const n = nodes[i];
          ctx.lineWidth = 3;
          ctx.strokeStyle = "rgba(12,10,8,0.85)";
          ctx.strokeText(HUBS[i].name, n.x, n.y + 7);
          ctx.fillStyle = `rgba(${CREME},${0.82 + glow[i] * 0.18})`;
          ctx.fillText(HUBS[i].name, n.x, n.y + 7);
        }
      }
    }

    const tick = (t: number) => {
      for (let i = 0; i < glow.length; i++) {
        glow[i] += ((i === hover ? 1 : 0) - glow[i]) * 0.12;
      }
      draw(t);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (!reduced && visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      let best = -1;
      let bestD = (Math.min(w, h) * 0.3) ** 2;
      for (let i = 0; i < HUBS.length; i++) {
        const d = (nodes[i].x - px) ** 2 + (nodes[i].y - py) ** 2;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      hover = best;
      if (reduced) {
        glow = HUBS.map((_, i) => (i === hover ? 1 : 0));
        draw(0);
      }
    };
    const onLeave = () => {
      hover = -1;
      if (reduced) {
        glow = HUBS.map(() => 0);
        draw(0);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    // a fonte do rótulo pode chegar depois do primeiro desenho
    document.fonts?.ready.then(() => draw(performance.now()));

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [labels]);

  return (
    <canvas
      ref={ref}
      className={className}
      role="img"
      aria-label="Grafo de notas do escritório: procedimentos, teses, padrões de peças, decisões, aprendizados, petições, jurisprudência, clientes, processos, atas e pautas, ligados entre si."
    />
  );
}
