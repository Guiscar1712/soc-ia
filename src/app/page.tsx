import Image from "next/image";
import { SmoothScroll } from "@/components/smooth-scroll";
import { FloatingCta } from "@/components/floating-cta";
import { CheckoutTracking } from "@/components/checkout-tracking";
import { SKILLS } from "@/components/box-carousel";
import { CTA_HREF, PRICE_VALUE, REQUIREMENTS } from "@/components/ui";
import { Ebooks } from "@/components/caixa/ebooks";
import { Skills } from "@/components/caixa/skills";
import { ScrollReveal } from "@/components/caixa/reveal";
import { Closing, Faq, Offer } from "@/components/caixa/closing";
import { Arrow, BUY_LABEL, BuyLink, EYEBROW, PriceLine, TITLE, Wordmark } from "@/components/caixa/parts";
import { EBOOK_PAGES, EBOOKS, GUIDES, IN_EACH, OAB, PROBLEMS, QUESTIONS, STEPS } from "@/components/caixa/content";
import "./material/material.css";

// Página de vendas da Caixa Preta SÓC.IA, no mesmo sistema visual de /material.
// A versão anterior está em /original. Preço e checkout vêm de components/ui.

function Pill({ src, alt, pos }: { src: string; alt: string; pos: string }) {
  return (
    <span className="photo-hover pill-in relative mx-[0.12em] inline-block h-[0.78em] w-[1.7em] overflow-hidden rounded-full align-[-0.06em]">
      <Image src={src} alt={alt} fill sizes="240px" className="object-cover" style={{ objectPosition: pos }} />
    </span>
  );
}

export default function Home() {
  return (
    <div className="mat">
      <CheckoutTracking />
      <SmoothScroll />
      <ScrollReveal />
      {/* No computador o cabeçalho acompanha a rolagem, com o botão de compra sempre à mão.
          No celular esse papel é do botão fixo no rodapé. */}
      <header className="absolute inset-x-0 top-0 z-40 text-[#efe9e1] md:fixed md:bg-ink/80 md:backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 md:px-10">
          <a href="#top" aria-label="Caixa Preta SÓC.IA, início" className="flex min-h-11 items-center">
            <Wordmark />
          </a>
          <nav className="ml-auto hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.2em] text-[#efe9e1]/70 lg:flex" aria-label="Seções">
            <a href="#dentro" className="flex min-h-11 items-center hover:text-[#efe9e1]">O que tem dentro</a>
            <a href="#manual" className="flex min-h-11 items-center hover:text-[#efe9e1]">O manual</a>
            <a href="#quem" className="flex min-h-11 items-center hover:text-[#efe9e1]">Quem criou</a>
            <a href="#duvidas" className="flex min-h-11 items-center hover:text-[#efe9e1]">Dúvidas</a>
          </nav>
          <a
            href={CTA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto hidden min-h-11 items-center gap-2.5 rounded-[4px] bg-bronze px-5 font-display text-[13px] font-bold uppercase text-ink transition-colors hover:bg-[#e2c9a0] md:inline-flex lg:ml-0"
          >
            {BUY_LABEL} <Arrow />
          </a>
        </div>
      </header>

      <main>
        {/* Abertura: o problema à esquerda, a Nathalia à direita e a marca assentada na base. */}
        <section id="top" className="relative z-10 flex min-h-svh flex-col bg-ink text-[#efe9e1]">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-0 h-[88%] w-full -translate-x-1/2 md:left-[66%] md:w-[44%]">
              <Image
                src="/caixa/topo.jpg"
                alt="Nathalia Fava sentada, de terno branco, olhando para a câmera"
                fill
                priority
                sizes="(min-width: 768px) 44vw, 100vw"
                className="object-cover object-[50%_10%]"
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
                Tire o escritório da sua cabeça. <span className="accent md:block">Sem contratar, sem curso, sem programar.</span>
              </h1>
              <p className="mt-5 max-w-[29rem] text-[16px] font-light leading-relaxed text-[#efe9e1]/80 md:mt-6 md:text-[17px]">
                {SKILLS.length} ferramentas de IA que aprendem o seu padrão e {EBOOKS.length} manuais de captação e
                gestão, {EBOOK_PAGES} páginas. Você instala hoje e aplica no seu ritmo.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-9">
                <BuyLink className="w-full sm:w-auto" />
                <PriceLine />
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

        {/* O problema, dito do jeito que acontece. */}
        <section className="bg-[#f6f2ec] pb-20 pt-[16vw] md:pb-32 md:pt-[9vw]">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <h2 className={`mx-auto mt-10 max-w-5xl text-center text-[clamp(2.1rem,6.2vw,5.8rem)] tracking-[-0.04em] ${TITLE}`}>
              O que só você{" "}
              <Pill src="/caixa/pill-a.jpg" alt="Nathalia Fava sorrindo, com as mãos juntas" pos="50% 18%" /> sabe fazer
              é um gargalo. <span className="accent">O que ninguém</span>{" "}
              <Pill src="/caixa/pill-b.jpg" alt="Nathalia Fava sentada, olhando para o lado" pos="50% 22%" />{" "}
              <span className="accent">mede é um chute.</span>
            </h2>
            <div className="mt-12 grid gap-8 md:mt-24 md:grid-cols-3 md:gap-12">
              {PROBLEMS.map(([title, body]) => (
                <div key={title}>
                  <p className="font-display text-xl font-semibold uppercase leading-[1.05] tracking-[-0.02em]">{title}</p>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#5f5348]">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* O que tem dentro: as duas partes e a lista das ferramentas. */}
        <section id="dentro" className="thread dark scroll-mt-16 py-20 md:py-36">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
              <div data-rv="scale" className="relative mx-auto aspect-[1122/1402] w-[min(70vw,19rem)] md:col-span-5 md:w-full">
                <Image
                  src="/images/caixa-preta-box.webp"
                  alt="Caixa Preta SÓC.IA aberta com o guia de boas-vindas, o guia do primeiro projeto, um POP e um contrato"
                  fill
                  sizes="(min-width: 768px) 40vw, 70vw"
                  className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]"
                />
              </div>
              <div className="md:col-span-7">
                <p className={`${EYEBROW} text-bronze`}>
                  O que tem dentro
                  <span className="h-px w-16 bg-current opacity-40" aria-hidden="true" />
                </p>
                <h2 className={`mt-7 text-[clamp(2.3rem,5.4vw,4.8rem)] ${TITLE}`}>
                  O que você leva <span className="accent">por {PRICE_VALUE}.</span>
                </h2>
                <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-12">
                  {[
                    [SKILLS.length, "ferramentas", "Cada uma tira da sua cabeça uma tarefa que o escritório repete. Vem com arquivo de instalação e guia de uso."],
                    [EBOOKS.length, "materiais", `${EBOOK_PAGES} páginas em PDF para responder as quatro perguntas que toda empresa responde.`],
                  ].map(([n, label, text]) => (
                    <div key={label}>
                      <p className="font-display text-[clamp(4.5rem,9vw,7.5rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-bronze">
                        {n}
                      </p>
                      <p className="mt-3 font-display text-2xl font-semibold uppercase tracking-[-0.02em]">{label}</p>
                      <p className="mt-3 text-[16px] font-light leading-relaxed text-[#efe9e1]/70">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-24 md:mt-40">
              <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-16">
                <div className="md:col-span-7">
                  <p className={`${EYEBROW} text-bronze`}>
                    {SKILLS.length} skills para a rotina
                    <span className="h-px w-16 bg-current opacity-40" aria-hidden="true" />
                  </p>
                  <h3 className={`mt-7 text-[clamp(2rem,4.4vw,3.8rem)] ${TITLE}`}>
                    Você ensina uma vez. <span className="accent">Ela faz do seu jeito.</span>
                  </h3>
                </div>
                <p className="text-lg font-light leading-relaxed text-[#efe9e1]/70 md:col-span-5">
                  Skill é uma instrução que fica salva no seu Claude. Toda vez que a tarefa aparecer, ele segue o padrão
                  do seu escritório, sem você explicar de novo.
                </p>
              </div>

              <div className="mt-12 md:mt-20">
                <Skills items={SKILLS.map(([name, what]) => [name, what] as const)} />
              </div>

              <div className="mt-16 grid gap-6 md:mt-28 md:grid-cols-12 md:gap-16">
                <p className="font-display text-2xl font-semibold uppercase leading-[1.05] tracking-[-0.02em] md:col-span-4">
                  E os guias <span className="accent">para começar.</span>
                </p>
                <ul className="grid gap-x-10 gap-y-3 text-[16px] leading-relaxed text-[#efe9e1]/70 sm:grid-cols-2 md:col-span-8">
                  {GUIDES.map((g) => (
                    <li key={g} className="flex gap-4">
                      <span className="mt-[0.75em] h-px w-4 shrink-0 bg-bronze" aria-hidden="true" />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-20">
                <BuyLink className="w-full sm:w-auto" />
                <PriceLine />
              </div>
            </div>
          </div>
        </section>

        {/* O manual: a tese, o que foi adaptado à OAB e os seis materiais. */}
        <section id="manual" className="thread scroll-mt-16 bg-[#efe9e1] py-20 md:py-36">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <p className={`${EYEBROW} text-[#9a6236]`}>
              {EBOOKS.length} materiais · {EBOOK_PAGES} páginas
              <span className="h-px w-16 bg-current opacity-40" aria-hidden="true" />
            </p>
            <h2 className={`mt-7 max-w-4xl text-[clamp(2.3rem,5.6vw,5rem)] ${TITLE}`}>
              Seu escritório é uma empresa. <span className="accent">Agora com o manual de uma.</span>
            </h2>

            <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236]">
                  Toda empresa que cresce sabe responder
                </p>
                <ol className="mt-6 space-y-5">
                  {QUESTIONS.map((q, i) => (
                    <li key={q} className="flex items-baseline gap-5">
                      <span className="font-display text-xl font-semibold text-bronze">{i + 1}</span>
                      <span className="font-display text-[clamp(1.5rem,2.9vw,2.4rem)] font-semibold uppercase leading-[1] tracking-[-0.03em]">
                        {q}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="space-y-5 text-[17px] font-light leading-relaxed text-[#5f5348] md:col-span-6">
                <p>
                  Advogado genérico compete por preço. Para sair dessa comparação, você precisa de quatro respostas. Os
                  materiais mostram como chegar em cada uma.
                </p>
                <p>
                  Eles pegam o que empresas comuns usam para crescer, com base em Alex Hormozi ($100M Offers e $100M
                  Leads), e adaptam à advocacia.
                </p>
                <ul className="grid gap-x-6 gap-y-2 pt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ink/75 sm:grid-cols-2">
                  {OAB.map((rule) => (
                    <li key={rule} className="flex gap-3">
                      <span className="mt-[0.75em] h-px w-3 shrink-0 bg-bronze" aria-hidden="true" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-14 md:mt-24">
              <Ebooks items={EBOOKS} />
            </div>

            <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-16">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236]">O que vem em cada material</p>
                <p className="mt-4 text-[17px] font-light leading-relaxed text-[#5f5348]">{IN_EACH.join(" · ")}.</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236]">Como usar</p>
                <p className="mt-4 text-[17px] font-light leading-relaxed text-[#5f5348]">
                  Comece pela Etapa 1, vá para a Etapa 3, que tem o efeito mais rápido, depois a 2 e a 4. Os dois e-books
                  de apoio entram junto: prospecção com a Etapa 2, indicadores com a Etapa 4. Uma parte por semana,
                  fazendo os exercícios. Os números dos exemplos são ilustrativos: você usa os seus.
                </p>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-16">
              <BuyLink tone="ink" className="w-full sm:w-auto" />
              <PriceLine />
            </div>
          </div>
        </section>

        {/* Como funciona: você implementa. */}
        <section className="thread dark py-20 md:py-36">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <h2 className={`mx-auto max-w-5xl text-center text-[clamp(2.3rem,6vw,5.4rem)] ${TITLE}`}>
              Sem aula para assistir. <span className="accent">Você instala e usa.</span>
            </h2>
            <ol className="mt-14 grid gap-12 sm:grid-cols-2 md:mt-24 md:grid-cols-4 md:gap-10">
              {STEPS.map(([title, body], i) => (
                <li key={title}>
                  <p className="font-display text-[clamp(4rem,7vw,6rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-bronze">{i + 1}</p>
                  <p className="mt-5 font-display text-xl font-semibold uppercase leading-[1.05] tracking-[-0.02em]">{title}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#efe9e1]/60">{body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14 flex flex-col items-center gap-5 md:mt-20">
              <BuyLink className="w-full sm:w-auto" />
              <PriceLine />
            </div>
          </div>
        </section>

        {/* Quem criou. */}
        <section id="quem" className="thread scroll-mt-16 bg-[#f6f2ec] py-20 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-10">
            <div data-rv="scale" className="photo-hover arch relative mx-auto aspect-[4/5] w-full max-w-[19rem] md:max-w-md">
              <Image
                src="/caixa/quem.jpg"
                alt="Nathalia Fava de terno branco, ajustando a gola"
                fill
                sizes="(min-width: 768px) 50vw, 80vw"
                className="object-cover object-[50%_14%]"
              />
            </div>
            <div className="max-w-lg">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9a6236]">Quem criou</p>
              <h2 className={`mt-6 text-[clamp(2.2rem,4vw,3.4rem)] ${TITLE}`}>
                Eu também tenho escritório <span className="accent">e cliente esperando.</span>
              </h2>
              <div className="mt-8 space-y-5 text-lg font-light leading-relaxed text-[#5f5348]">
                <p>
                  Sou Nathalia Fava, advogada e empresária. No Fava &amp; Vitorino, gestão e IA fazem parte da operação.
                </p>
                <p>
                  A Caixa Preta SÓC.IA reúne ferramentas e materiais construídos a partir dessa experiência, para você
                  adaptar ao seu escritório.
                </p>
              </div>
              <p className="hook mt-10 text-3xl">Nathalia Fava</p>
              <BuyLink tone="ink" className="mt-10 w-full sm:w-auto" />
            </div>
          </div>
        </section>

        <Offer />
        <Faq />
        <Closing />
      </main>
      <FloatingCta label={BUY_LABEL} />
    </div>
  );
}
