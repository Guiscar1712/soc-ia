import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { OpenSheet, Sheet } from "./links-client";
import { LexMark } from "./lex-mark";
import "./links.css";
import "./sheets.css";

export const metadata: Metadata = {
  title: "Nathalia Fava",
  description:
    "Gestão e IA para quem advoga. Escritório bom não pode depender de uma pessoa lembrar de tudo.",
  openGraph: { title: "Nathalia Fava", images: ["/links/nathalia-maos.jpg"], locale: "pt_BR" },
};

const WHATSAPP = "https://wa.me/5541988797899?text=";
const wa = (text: string) => WHATSAPP + encodeURIComponent(text);

/** Atribuição fixa da bio do Instagram. Não copia a query de quem chegou em /links. */
const BIO_UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=link-na-bio";
const withBioUtm = (url: string, content: string) =>
  `${url}?${BIO_UTM}&utm_content=${encodeURIComponent(content)}`;

const IMPLEMENTACAO = withBioUtm("https://consultoria.metodosocia.com.br", "implementacao");
const CONSULTORIA_SOS = withBioUtm("https://consultoria.metodosocia.com.br", "consultoria-sos");

const ROW =
  "group relative flex w-full cursor-pointer items-center justify-between gap-5 overflow-hidden py-6 text-left md:py-7";
const LABEL = "font-mono text-[11px] uppercase tracking-[0.26em] text-[#e0aa78]";

/** Conteúdo de uma linha: nome grande, o que é, e a seta. A faixa bronze sobe no hover. */
function Row({ name, what }: { name: string; what: string }) {
  return (
    <>
      <span
        className="absolute inset-0 origin-bottom scale-y-0 bg-bronze transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-y-100"
        aria-hidden="true"
      />
      <span className="relative transition-[transform,color] duration-300 group-hover:translate-x-4 group-hover:text-ink">
        <span className="block font-display text-[clamp(1.45rem,6.4vw,2.1rem)] font-semibold uppercase leading-[1] tracking-[-0.025em]">
          {name}
        </span>
        <span className="mt-2 block max-w-md text-[15px] leading-snug text-[#efe9e1]/60 transition-colors duration-300 group-hover:text-ink/75 md:text-base">
          {what}
        </span>
      </span>
      <span className="relative mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#efe9e1]/25 transition-colors duration-300 group-hover:border-ink group-hover:text-ink">
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M5 19 19 5M9 5h10v10" fill="none" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </span>
    </>
  );
}

export default function LinksPage() {
  return (
    <div className="links overflow-x-clip bg-ink text-[#efe9e1]">
      <main className="mx-auto max-w-7xl md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        {/* Quem é: a foto do ensaio com o nome assentado na base. No desktop fica parada ao lado dos links. */}
        <header className="relative h-[74svh] min-h-[460px] md:sticky md:top-0 md:h-svh">
          <Image
            src="/links/nathalia-maos.jpg"
            alt="Nathalia Fava de blazer branco, com as mãos juntas, olhando para a câmera"
            fill
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover object-[50%_22%]"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(0deg,#0c0a08_10%,rgb(12_10_8/0.72)_30%,transparent_58%),linear-gradient(180deg,rgb(12_10_8/0.55),transparent_18%)] md:bg-[linear-gradient(0deg,#0c0a08_5%,rgb(12_10_8/0.6)_26%,transparent_52%),linear-gradient(180deg,rgb(12_10_8/0.6),transparent_20%),linear-gradient(90deg,#0c0a08,transparent_22%),linear-gradient(270deg,#0c0a08,transparent_30%)]"
            aria-hidden="true"
          />
          <div className="absolute left-5 top-5 flex items-center gap-2.5 md:left-10 md:top-7">
            <BrandMark className="h-auto w-8" title="" />
            <span className="font-display text-[22px] font-bold tracking-[0.02em]">
              <span className="text-bronze">SÓC</span>.IA
            </span>
          </div>
          <div className="absolute inset-x-5 bottom-6 md:inset-x-10 md:bottom-10">
            <h1 className="font-display text-[clamp(2.6rem,11vw,4.4rem)] font-semibold uppercase leading-[0.9] tracking-[-0.035em]">
              Nathalia <span className="text-bronze">Fava</span>
            </h1>
            <p className="mt-4 font-mono text-[12px] uppercase leading-relaxed tracking-[0.2em] text-[#efe9e1]/75">
              Gestão e IA para quem advoga
            </p>
            <a
              className="mt-4 inline-flex min-h-11 items-center font-display text-[15px] font-semibold text-[#efe9e1]/85 underline decoration-[#efe9e1]/30 underline-offset-8 transition-colors hover:text-[#efe9e1] hover:decoration-bronze"
              href="https://www.instagram.com/nathaliafava/"
              target="_blank"
              rel="noopener"
            >
              @nathaliafava
            </a>
          </div>
        </header>

        <div className="px-5 pb-6 pt-12 md:px-10 md:pb-16 md:pt-28">
          <p className="max-w-xl font-display text-[clamp(1.9rem,7.6vw,3rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em] text-balance">
            Escritório bom não pode depender de uma pessoa <span className="text-bronze">lembrar de tudo.</span>
          </p>

          <section className="mt-12 md:mt-16" aria-labelledby="comece">
            <h2 id="comece" className={LABEL}>
              Comece por aqui
            </h2>
            <ul className="mt-4 border-t border-[#efe9e1]/15">
              <li className="border-b border-[#efe9e1]/15">
                <Link className={ROW} href="/material">
                  <Row name="Material gratuito" what="7 skills para o Claude, prontas para baixar e usar hoje." />
                </Link>
              </li>
              <li className="border-b border-[#efe9e1]/15">
                <a className={ROW} href={IMPLEMENTACAO} target="_blank" rel="noopener">
                  <Row name="Implementação SÓC.IA" what="Eu monto a IA no seu escritório, junto com você, em 15 dias." />
                </a>
              </li>
              <li className="border-b border-[#efe9e1]/15">
                <OpenSheet target="d-caixa" className={ROW}>
                  <Row
                    name="Caixa Preta SÓC.IA"
                    what="Skills, prompts e guias prontos para você instalar sozinha. R$ 97, pagamento único."
                  />
                </OpenSheet>
              </li>
            </ul>
          </section>

          <section className="mt-12 md:mt-16" aria-labelledby="tambem">
            <h2 id="tambem" className={LABEL}>
              Também comigo
            </h2>
            <ul className="mt-4 border-t border-[#efe9e1]/15">
              <li className="border-b border-[#efe9e1]/15">
                <OpenSheet target="d-sos" className={ROW}>
                  <Row name="Consultoria S.O.S" what="3 meses comigo para organizar processos, responsabilidades e gestão." />
                </OpenSheet>
              </li>
              <li className="border-b border-[#efe9e1]/15">
                <OpenSheet target="d-lex" className={ROW}>
                  <Row name="LexHub" what="Cálculos jurídicos e jurisprudência no seu fluxo de trabalho." />
                </OpenSheet>
              </li>
            </ul>
          </section>

          <section className="mt-12 md:mt-16" aria-labelledby="contatos">
            <h2 id="contatos" className={LABEL}>
              Contatos
            </h2>
            <ul className="mt-4 border-t border-[#efe9e1]/15">
              <li className="border-b border-[#efe9e1]/15">
                <a
                  className={ROW}
                  href={wa("Oi, Nathalia! Vim pelo Instagram e quero falar sobre parceria ou palestra.")}
                  target="_blank"
                  rel="noopener"
                >
                  <Row name="Parcerias e palestras" what="Vamos levar essa conversa para o seu público." />
                </a>
              </li>
              <li className="border-b border-[#efe9e1]/15">
                <a className={ROW} href="https://www.favaevitorino.com.br/" target="_blank" rel="noopener">
                  <Row name="Fava e Vitorino Advocacia" what="Conheça nosso escritório e áreas de atuação." />
                </a>
              </li>
            </ul>
          </section>
        </div>
      </main>

      {/* A marca inteira, de ponta a ponta, cortada na base. */}
      <p
        className="pointer-events-none relative z-10 mt-10 -mb-[0.2em] select-none whitespace-nowrap bg-ink text-center font-display text-[33vw] font-bold leading-[0.8] tracking-[-0.05em] text-bronze/90 md:mt-0"
        aria-hidden="true"
      >
        SÓC.IA
      </p>

      <div className="lp">
        <Sheet id="d-sos" label="Consultoria S.O.S">
        <div
          className="cover"
          style={
            {
              "--cover": "url('/links/capa-sos-pbq.jpg')",
              backgroundPosition: "center top",
              aspectRatio: "1 / 1",
            } as React.CSSProperties
          }
        >
          <span className="kind">Sua outra sócia</span>
          <h3>
            Organize o escritório <i>com acompanhamento</i>
          </h3>
        </div>
        <div className="sheet-body">
          <p>3 meses comigo para estruturar processos, responsabilidades e gestão.</p>
          <p>
            <b>O que fica estruturado</b>
          </p>
          <ul>
            <li>Processos do escritório</li>
            <li>Responsabilidades de cada pessoa da equipe</li>
            <li>Rotinas de gestão</li>
          </ul>
          <a className="btn btn-solid" href={CONSULTORIA_SOS} target="_blank" rel="noopener">
            Candidatar meu escritório
          </a>
        </div>
        </Sheet>

        <Sheet id="d-lex" label="LexHub">
        <div className="cover brand">
          <div className="emblem lex">
            <LexMark />
            <span>lexhub</span>
          </div>
          <span className="kind">IA para a advocacia</span>
          <h3>
            Cálculos e <i>jurisprudência</i>
          </h3>
        </div>
        <div className="sheet-body">
          <p>
            Conheça o plugin de cálculos jurídicos e pesquise jurisprudência para fundamentar suas
            peças.
          </p>
          <ul>
            <li>Cálculos jurídicos dentro da conversa</li>
            <li>Jurisprudência real, com o link do tribunal</li>
            <li>Apoio na construção de peças a partir do material do caso</li>
          </ul>
          <a className="btn btn-solid" href="https://lexhubtech.com/" target="_blank" rel="noopener">
            Acessar a LexHub
          </a>
        </div>
        </Sheet>

        <Sheet id="d-caixa" label="Caixa Preta SÓC.IA">
        <div className="cover brand">
          <Image
            className="emblem cp"
            src="/links/caixa-preta-emblem.png"
            alt="Caixa Preta SÓC.IA"
            width={262}
            height={87}
          />
          <span className="kind">Você implementa</span>
          <h3>
            Comece pelo <i>que se repete</i>
          </h3>
        </div>
        <div className="sheet-body">
          <p>Skills de IA, guias e processos de exemplo para aplicar no seu ritmo.</p>
          <ul>
            <li>7 skills com arquivo de instalação e guia de uso</li>
            <li>Guia de início, Mapa do caso e Manual do Claude para o escritório</li>
            <li>30 prompts e 5 POPs de exemplo para adaptar</li>
            <li>R$ 97 · pagamento único</li>
          </ul>
          <p>Requer Claude ou ChatGPT. Assinatura da plataforma não incluída.</p>
          <Link className="btn btn-solid" href="/">
            Conhecer a Caixa Preta
          </Link>
        </div>
        </Sheet>
      </div>
    </div>
  );
}
