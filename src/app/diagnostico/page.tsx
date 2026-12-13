import type { Metadata } from "next";
import Script from "next/script";
import Image from "next/image";
import { DiagnosticoForm } from "./form";
import { UTM_KEYS, type Utms, parseOrigem } from "./questions";
import "../material/material.css";
import "./diagnostico.css";

// Pixel do site, usado quando META_PIXEL_ID não está definido.
const SITE_PIXEL_ID = "4243110902615033";

export const metadata: Metadata = {
  title: "Diagnóstico do seu escritório | SÓC.IA",
  description:
    "Responda 7 perguntas sobre o seu escritório e continue a conversa com a Nathalia Fava no WhatsApp.",
  alternates: { canonical: "/diagnostico" },
  openGraph: {
    title: "Diagnóstico do seu escritório | SÓC.IA",
    description:
      "Responda 7 perguntas sobre o seu escritório e continue a conversa com a Nathalia Fava no WhatsApp.",
    locale: "pt_BR",
    type: "website",
  },
};

type Search = Promise<{ [key: string]: string | string[] | undefined }>;

function single(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export default async function DiagnosticoPage({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const origem = parseOrigem(single(params.origem));

  const utms: Utms = {};
  for (const key of UTM_KEYS) {
    const value = single(params[key]).trim().slice(0, 150);
    if (value) utms[key] = value;
  }

  const configured = process.env.META_PIXEL_ID?.trim() ?? "";
  const pixelId = /^\d{5,20}$/.test(configured) ? configured : SITE_PIXEL_ID;

  return (
    <div className="mat">
      <div className="dark relative flex min-h-svh flex-col overflow-hidden">
        {/* Mesma abertura das outras páginas: a Nathalia à direita, fundida no fundo escuro. */}
        <div className="absolute inset-0 hidden md:block" aria-hidden="true">
          <div className="absolute bottom-0 left-[66%] top-0 w-[46%] -translate-x-1/2">
            <Image
              src="/diagnostico/nathalia.jpg"
              alt=""
              fill
              priority
              sizes="46vw"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute -inset-px bg-[linear-gradient(0deg,var(--ink)_2%,transparent_30%),linear-gradient(180deg,var(--ink),transparent_18%),linear-gradient(90deg,var(--ink),transparent_30%,transparent_78%,var(--ink))]" />
          </div>
        </div>
      <Script id="meta-pixel-diagnostico" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId}');
fbq('track', 'PageView');`}
      </Script>
        <DiagnosticoForm origem={origem} utms={utms} />
      </div>
    </div>
  );
}
