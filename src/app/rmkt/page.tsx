import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { FloatingCta } from "@/components/floating-cta";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SKILLS } from "@/components/box-carousel";
import { REQUIREMENTS } from "@/components/ui";
import { ScrollReveal } from "@/components/caixa/reveal";
import { Arrow, BuyLink, EYEBROW, PriceLine, TITLE, Wordmark } from "@/components/caixa/parts";
import { EBOOK_PAGES, EBOOKS, GUIDES } from "@/components/caixa/content";
import "../material/material.css";

const CHECKOUT_67 = "https://chk.eduzz.com/zoaqb3cw";
const FROM = "R$ 147";
const VALUE = "R$ 67";
const LABEL = `Quero a Caixa Preta SÓC.IA por ${VALUE}`;
const ITEMS = SKILLS.length + EBOOKS.length;
/** Preço dividido pelo número de ferramentas e materiais, arredondado para cima. */
const PER_ITEM = Math.ceil(67 / ITEMS);

// Oferta de R$ 67 mostrada depois que a pessoa baixa uma skill gratuita, sem a confirmação de envio.
export const metadata: Metadata = {
  title: `Caixa Preta SÓC.IA | Você baixou uma skill. Leve a caixa inteira por ${VALUE}`,
  description: `${SKILLS.length} ferramentas de IA e ${EBOOKS.length} manuais de captação e gestão para o seu escritório. Caixa Preta SÓC.IA por ${VALUE}, pagamento único.`,
  robots: { index: false, follow: false },
};

/** As dúvidas de quem acabou de baixar uma skill, com a resposta curta. Fatos das dúvidas da página principal. */
const OBJECTIONS: [string, string][] = [
  ["\"Não sei usar IA.\"", "Cada ferramenta vem com guia de instalação e de uso. Você começa por uma só e segue o passo a passo."],
  ["\"Não tenho tempo para implementar.\"", "Não tem aula para assistir. Escolha a tarefa que mais se repete, instale a ferramenta dela e use no próximo caso."],
  ["\"Meu escritório funciona de outro jeito.\"", "As ferramentas aprendem o seu padrão: você informa como o trabalho é feito aí e ajusta os modelos."],
  ["\"Vai virar mais uma mensalidade.\"", `Não. São ${VALUE}, uma vez. A assinatura do Claude ou do ChatGPT é separada e não está incluída.`],
  ["\"E se a IA errar?\"", "Ela prepara, você revisa. Nada é enviado, assinado ou protocolado sem a sua conferência."],
];

function Buy({ tone = "bronze", center = false }: { tone?: "bronze" | "ink"; center?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-8 gap-y-4 ${center ? "justify-center" : ""}`}>
      <BuyLink tone={tone} href={CHECKOUT_67} label={LABEL} className="w-full sm:w-auto" />
      <PriceLine from={FROM} value={VALUE} />
    </div>
  );
}

export default function RemarketingOffer() {
  return (
    <div className="mat">
      <Script id="eduzz-rmkt-checkout" strategy="afterInteractive">
        {`(function () {
  document.querySelectorAll('a[href^="https://chk.eduzz.com/"]').forEach(function (btn) {
    var checkout = new URL(btn.href);
    if (checkout.origin !== 'https://chk.eduzz.com' || checkout.pathname !== '/zoaqb3cw') return;
    if (btn.dataset.eduzzClickTracked) return;
    btn.dataset.eduzzClickTracked = 'true';
    btn.addEventListener('click', function () {
      if (typeof window.fbq === 'function') window.fbq('trackCustom', 'CliqueCheckout');
    });
  });
})();`}
      </Script>
      <SmoothScroll />
      <ScrollReveal />

      <header className="absolute inset-x-0 top-0 z-40 text-[#efe9e1] md:fixed md:bg-ink/80 md:backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 md:px-10">
          <a href="#top" aria-label="Caixa Preta SÓC.IA, início" className="flex min-h-11 items-center">
            <Wordmark />
          </a>
          <a
            href={CHECKOUT_67}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto hidden min-h-11 items-center gap-2.5 rounded-[4px] bg-bronze px-5 font-display text-[13px] font-bold uppercase text-ink transition-colors hover:bg-[#e2c9a0] md:inline-flex"
          >
            {LABEL} <Arrow />
          </a>
        </div>
      </header>

      <main>
        {/* Abertura: fala com quem acabou de baixar uma skill. */}
        <section id="top" className="relative z-10 flex min-h-svh flex-col bg-ink text-[#efe9e1]">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-0 h-[88%] w-full -translate-x-1/2 md:left-[66%] md:w-[44%]">
              <Image
                src="/caixa/fechamento.jpg"
                alt="Nathalia Fava em pé, de terno branco, dentro de um círculo de luz"
                fill
                priority
                sizes="(min-width: 768px) 44vw, 100vw"
                className="object-cover object-[50%_8%]"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(0deg,var(--ink)_30%,rgb(12_10_8/0.72)_52%,transparent_78%)] md:bg-[linear-gradient(0deg,var(--ink)_4%,transparent_45%),linear-gradient(90deg,var(--ink),transparent_24%,transparent_80%,var(--ink))]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-[30vw] pt-[17rem] md:justify-center md:px-10 md:pb-[17.3vw] md:pt-20">
            <div className="rise max-w-[24rem] md:max-w-[46vw] lg:max-w-[37rem] [animation-delay:150ms]">
              <p className={`${EYEBROW} text-bronze`}>
                Caixa Preta SÓC.IA
                <span className="h-px w-12 bg-current opacity-50" aria-hidden="true" />
              </p>
              <h1 className={`mt-5 text-[clamp(2rem,min(3.35vw,5.5svh),3.2rem)] ${TITLE}`}>
                Você baixou uma skill. <span className="accent md:block">Leve a caixa inteira por {VALUE}.</span>
              </h1>
              <p className="mt-5 max-w-[29rem] text-[16px] font-light leading-relaxed text-[#efe9e1]/80 md:mt-6 md:text-[17px]">
                Uma skill cuida de uma tarefa. A Caixa Preta SÓC.IA traz {SKILLS.length} ferramentas de IA que aprendem
                o seu padrão e {EBOOKS.length} manuais de captação e gestão, {EBOOK_PAGES} páginas. Um pagamento, sem
                mensalidade.
              </p>
              <div className="mt-7 md:mt-9">
                <Buy />
              </div>
              <p className="mt-5 text-[13px] text-[#efe9e1]/55">{REQUIREMENTS}</p>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[20%]" aria-hidden="true">
            <p className="rise select-none whitespace-nowrap text-center font-display text-[21vw] font-bold leading-[0.74] tracking-[-0.055em] text-bronze">
              SÓC.IA
            </p>
          </div>
        </section>

        {/* As dúvidas antes de levar, respondidas sem rodeio. */}
        <section className="bg-[#f6f2ec] pb-20 pt-[16vw] md:pb-32 md:pt-[9vw]">
          <div className="mx-auto w-full max-w-4xl px-5 md:px-10">
            <h2 className={`mt-10 text-center text-[clamp(2.2rem,6vw,5.2rem)] tracking-[-0.04em] ${TITLE}`}>
              Cinco dúvidas <span className="accent">antes de levar.</span>
            </h2>
            <ul className="mt-12 space-y-10 md:mt-20 md:space-y-12">
              {OBJECTIONS.map(([doubt, answer]) => (
                <li key={doubt} className="grid gap-3 md:grid-cols-12 md:gap-10">
                  <p className="font-display text-[clamp(1.4rem,2.6vw,2rem)] font-semibold uppercase leading-[1.05] tracking-[-0.03em] md:col-span-6">
                    {doubt}
                  </p>
                  <p className="text-[17px] font-light leading-relaxed text-[#5f5348] md:col-span-6">{answer}</p>
                </li>
              ))}
            </ul>
            <div className="mt-14 md:mt-20">
              <Buy tone="ink" center />
            </div>
          </div>
        </section>

        {/* A pilha: tudo o que vem pelo preço. */}
        <section className="thread dark py-20 md:py-36">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
              <div data-rv="scale" className="relative mx-auto aspect-[1122/1402] w-[min(64vw,17rem)] md:col-span-4 md:w-full">
                <Image
                  src="/images/caixa-preta-box.webp"
                  alt="Caixa Preta SÓC.IA aberta com o guia de boas-vindas, o guia do primeiro projeto, um POP e um contrato"
                  fill
                  sizes="(min-width: 768px) 32vw, 64vw"
                  className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]"
                />
              </div>
              <div className="md:col-span-8">
                <p className={`${EYEBROW} text-bronze`}>
                  O que você leva
                  <span className="h-px w-16 bg-current opacity-40" aria-hidden="true" />
                </p>
                <h2 className={`mt-7 text-[clamp(2.3rem,5.4vw,4.8rem)] ${TITLE}`}>
                  {ITEMS} itens. <span className="accent">Menos de R$ {PER_ITEM} cada.</span>
                </h2>
                <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-[#efe9e1]/75">
                  {SKILLS.length} ferramentas e {EBOOKS.length} manuais por {VALUE}. Os guias para começar vêm junto.
                </p>
              </div>
            </div>

            <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-16">
              <div>
                <p className="font-display text-[clamp(4.5rem,8vw,7rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-bronze">
                  {SKILLS.length}
                </p>
                <p className="mt-3 font-display text-2xl font-semibold uppercase tracking-[-0.02em]">ferramentas de IA</p>
                <ul className="mt-6 space-y-2.5 text-[17px] leading-relaxed text-[#efe9e1]/80">
                  {SKILLS.map(([name]) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-display text-[clamp(4.5rem,8vw,7rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-bronze">
                  {EBOOKS.length}
                </p>
                <p className="mt-3 font-display text-2xl font-semibold uppercase tracking-[-0.02em]">
                  manuais, {EBOOK_PAGES} páginas
                </p>
                <ul className="mt-6 space-y-2.5 text-[17px] leading-relaxed text-[#efe9e1]/80">
                  {EBOOKS.map((e) => (
                    <li key={e.id}>
                      {e.name} <span className="text-[#efe9e1]/45">· {e.pages} páginas</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-14 max-w-3xl text-[15px] leading-loose text-[#efe9e1]/60 md:mt-20">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.26em] text-bronze">E os guias para começar</span>
              {GUIDES.join(" · ")}
            </p>
            <div className="mt-12 md:mt-16">
              <Buy />
            </div>
          </div>
        </section>

        {/* O preço e o porquê dele. */}
        <section className="thread bg-[#efe9e1] py-20 md:py-32">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-10">
            <div>
              <h2 className={`text-[clamp(2.3rem,5.4vw,4.6rem)] ${TITLE}`}>
                Por que <span className="accent">{VALUE}?</span>
              </h2>
              <div className="mt-8 space-y-5 text-lg font-light leading-relaxed text-[#5f5348]">
                <p>
                  Porque aqui quem implementa é você. Não tem aula, reunião nem a minha equipe dentro da sua operação: tem
                  as ferramentas, os manuais e os guias.
                </p>
                <p>
                  E porque você já baixou uma skill minha. Este preço é para quem chegou por ela.
                </p>
              </div>
              <p className="hook mt-8 text-3xl">Nathalia Fava</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236]">Caixa Preta SÓC.IA</p>
              <PriceLine big from={FROM} value={VALUE} className="mt-5" />
              <BuyLink tone="ink" href={CHECKOUT_67} label={LABEL} className="mt-8 w-full" />
              <p className="mt-4 text-[13px] leading-relaxed text-[#5f5348]">
                Materiais digitais. {REQUIREMENTS} Aulas, configuração individual e acompanhamento não estão incluídos.
                Revise os resultados antes de usar.
              </p>
            </div>
          </div>
        </section>

        {/* Fechamento: duas opções e a marca de ponta a ponta. */}
        <section className="thread dark overflow-hidden">
          <div className="mx-auto w-full max-w-5xl px-5 pt-24 text-center md:px-10 md:pt-40">
            <h2 className={`text-[clamp(2.3rem,6vw,5.4rem)] ${TITLE}`}>
              Você pode explicar de novo amanhã. <span className="accent">Ou ensinar uma vez.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg font-light leading-relaxed text-[#efe9e1]/75">
              Escolha a tarefa que mais se repete e comece por ela hoje.
            </p>
            <div className="mt-9">
              <Buy center />
            </div>
          </div>
          <p
            className="pointer-events-none mt-16 -mb-[0.2em] select-none whitespace-nowrap text-center font-display text-[33vw] font-bold leading-[0.8] tracking-[-0.05em] text-bronze/90 md:mt-24"
            aria-hidden="true"
          >
            SÓC.IA
          </p>
          <div className="h-20 md:hidden" aria-hidden="true" />
        </section>
      </main>
      <FloatingCta href={CHECKOUT_67} label={LABEL} />
    </div>
  );
}
