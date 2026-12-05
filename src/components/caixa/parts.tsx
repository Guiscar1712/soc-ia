import { BrandMark } from "@/components/brand-mark";
import { CTA_HREF, PRICE_FROM, PRICE_VALUE } from "@/components/ui";

export const TITLE = "font-display font-semibold uppercase leading-[0.92] tracking-[-0.035em] text-balance";
export const EYEBROW = "flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.26em]";
export const BUY_LABEL = "Quero a Caixa Preta SÓC.IA";

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 ${down ? "rotate-[135deg]" : ""}`} aria-hidden="true">
      <path d="M5 19 19 5M9 5h10v10" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

/** Assinatura oficial, sem subtítulo. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className="h-auto w-8" title="" />
      <span className="font-display text-[22px] font-bold tracking-[0.02em]">
        <span className="text-bronze">SÓC</span>.IA
      </span>
    </span>
  );
}

/**
 * Botão de compra. Fica sempre no HTML inicial: o CheckoutTracking e o repasse de UTM
 * procuram os links da Eduzz uma vez, no carregamento.
 */
export function BuyLink({
  tone = "bronze",
  className = "",
  href = CTA_HREF,
  label = BUY_LABEL,
}: {
  tone?: "bronze" | "ink";
  className?: string;
  href?: string;
  label?: string;
}) {
  const color = tone === "bronze" ? "bg-bronze text-ink hover:bg-[#e2c9a0]" : "bg-ink text-[#efe9e1] hover:bg-[#2f201b]";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta=""
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-[4px] px-7 text-center font-display text-[15px] font-bold uppercase transition-colors ${color} ${className}`}
    >
      {label} <Arrow />
    </a>
  );
}

export function PriceLine({
  className = "",
  big = false,
  from = PRICE_FROM,
  value = PRICE_VALUE,
}: {
  className?: string;
  big?: boolean;
  from?: string;
  value?: string;
}) {
  return (
    <p className={`flex ${big ? "flex-col gap-2" : "flex-wrap items-baseline gap-x-3 gap-y-1"} ${className}`}>
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-60">
        de <s>{from}</s> por
      </span>
      <span
        className={`font-display font-semibold leading-none tracking-[-0.03em] text-bronze ${
          big ? "text-[clamp(4rem,9vw,7.5rem)]" : "text-4xl md:text-5xl"
        }`}
      >
        {value}
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">pagamento único</span>
    </p>
  );
}
