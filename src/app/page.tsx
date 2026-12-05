import Image from "next/image";
import { SmoothScroll } from "@/components/smooth-scroll";
import { FloatingCta } from "@/components/floating-cta";
import { CheckoutTracking } from "@/components/checkout-tracking";
import { SKILLS } from "@/components/box-carousel";
import { REQUIREMENTS } from "@/components/ui";
import { Ebooks } from "@/components/caixa/ebooks";
import { Closing, Faq, Offer } from "@/components/caixa/closing";
import { BUY_LABEL, BuyLink, EYEBROW, PriceLine, TITLE, Wordmark } from "@/components/caixa/parts";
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
      <header className="absolute inset-x-0 top-0 z-30 text-[#efe9e1]">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 md:h-20 md:px-10">
          <a href="#top" aria-label="Caixa Preta SÓC.IA, início" className="flex min-h-11 items-center">
            <Wordmark />
          </a>
          <nav className="ml-auto hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#efe9e1]/70 md:flex" aria-label="Seções">
            <a href="#dentro" className="hover:text-[#efe9e1]">O que tem dentro</a>
            <a href="#manual" className="hover:text-[#efe9e1]">O manual</a>
            <a href="#quem" className="hover:text-[#efe9e1]">Quem criou</a>
            <a href="#duvidas" className="hover:text-[#efe9e1]">Dúvidas</a>
          </nav>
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

          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-[30vw] pt-[17rem] md:justify-center md:px-10 md:pb-[16.5vw] md:pt-24">
            <div className="rise max-w-[24rem] md:max-w-[44vw] lg:max-w-[33rem] [animation-delay:150ms]">
              <p className={`${EYEBROW} text-bronze`}>
                Caixa Preta SÓC.IA
                <span className="h-px w-12 bg-current opacity-50" aria-hidden="true" />
              </p>
              <h1 className={`mt-5 text-[clamp(2rem,min(3.9vw,6.4svh),3.7rem)] ${TITLE}`}>
                Seu escritório é uma empresa. <span className="accent">Hoje ele depende da sua memória.</span>
              </h1>
              <p className="mt-5 max-w-[29rem] text-[16px] font-light leading-relaxed text-[#efe9e1]/80 md:mt-6 md:text-[17px]">
                {SKILLS.length} ferramentas de IA para as tarefas que se repetem e {EBOOKS.length} materiais de gestão e
                captação. Você instala, adapta ao seu padrão e aplica no seu ritmo.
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
            <h2 className={`reveal mx-auto mt-10 max-w-5xl text-center text-[clamp(2.1rem,6.2vw,5.8rem)] tracking-[-0.04em] ${TITLE}`}>
              Você explica{" "}
              <Pill src="/caixa/pill-a.jpg" alt="Nathalia Fava sorrindo, com as mãos juntas" pos="50% 18%" /> a mesma
              tarefa toda semana. <span className="accent">E não sabe</span>{" "}
              <Pill src="/caixa/pill-b.jpg" alt="Nathalia Fava sentada, olhando para o lado" pos="50% 22%" />{" "}
              <span className="accent">de onde vem o próximo contrato.</span>
            </h2>
            <div className="mt-12 grid gap-8 border-t border-ink/15 pt-8 md:mt-24 md:grid-cols-3">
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
        <section id="dentro" className="thread dark scroll-mt-10 py-20 md:py-36">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
              <div className="reveal relative mx-auto aspect-[1122/1402] w-[min(70vw,19rem)] md:col-span-5 md:w-full">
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
                  As ferramentas <span className="accent">e o manual.</span>
                </h2>
                <dl className="mt-10 border-b border-[#efe9e1]/15">
                  {[
                    ["Ferramentas", `${SKILLS.length} skills de IA, com arquivo de instalação e guia de uso, para as tarefas que o escritório repete.`],
                    ["Manual", `${EBOOKS.length} materiais em PDF, ${EBOOK_PAGES} páginas, sobre captação e gestão, com uma tese só: o escritório é uma empresa.`],
                  ].map(([term, text]) => (
                    <div key={term} className="grid gap-2 border-t border-[#efe9e1]/15 py-6 md:grid-cols-[10rem_1fr] md:gap-6">
                      <dt className="font-display text-2xl font-semibold uppercase tracking-[-0.02em]">{term}</dt>
                      <dd className="text-[17px] font-light leading-relaxed text-[#efe9e1]/75">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-20 md:mt-32">
              <p className={`${EYEBROW} text-bronze`}>
                {SKILLS.length} skills para a rotina
                <span className="h-px w-16 bg-current opacity-40" aria-hidden="true" />
              </p>
              <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#efe9e1]/75">
                Skill é uma instrução que fica salva no seu Claude. Você ensina uma vez como o trabalho é feito, e ele
                aplica sempre que a tarefa pedir.
              </p>
              <ul className="mt-10 grid border-t border-[#efe9e1]/15 md:grid-cols-2 md:gap-x-16">
                {SKILLS.map(([name, what]) => (
                  <li key={name} className="border-b border-[#efe9e1]/15 py-6">
                    <p className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-semibold uppercase leading-[1.02] tracking-[-0.02em]">
                      {name}
                    </p>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#efe9e1]/60 first-letter:uppercase">{what}</p>
                  </li>
                ))}
                <li className="border-b border-[#efe9e1]/15 py-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">E os guias para começar</p>
                  <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-[#efe9e1]/60">
                    {GUIDES.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* O manual: a tese, o que foi adaptado à OAB e os seis materiais. */}
        <section id="manual" className="thread scroll-mt-10 bg-[#efe9e1] py-20 md:py-36">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <p className={`${EYEBROW} text-[#9a6236]`}>
              {EBOOKS.length} materiais · {EBOOK_PAGES} páginas
              <span className="h-px w-16 bg-current opacity-40" aria-hidden="true" />
            </p>
            <h2 className={`reveal mt-7 max-w-4xl text-[clamp(2.3rem,5.6vw,5rem)] ${TITLE}`}>
              Seu escritório é uma empresa. <span className="accent">Agora com o manual de uma.</span>
            </h2>

            <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a6236]">
                  Toda empresa que cresce sabe responder
                </p>
                <ol className="mt-4 border-b border-ink/15">
                  {QUESTIONS.map((q, i) => (
                    <li key={q} className="flex items-baseline gap-5 border-t border-ink/15 py-4">
                      <span className="font-display text-xl font-semibold text-bronze">{i + 1}</span>
                      <span className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold uppercase leading-[1.05] tracking-[-0.02em]">
                        {q}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="space-y-5 text-[17px] font-light leading-relaxed text-[#5f5348] md:col-span-6">
                <p>
                  Advogado genérico compete por preço. Quem sabe para quem trabalha, de onde vem cada contrato e quanto
                  cada cliente deixa vira a escolha óbvia.
                </p>
                <p>
                  Os materiais pegam o que empresas comuns usam para crescer, com base em Alex Hormozi ($100M Offers e
                  $100M Leads), e adaptam à advocacia.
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
            <h2 className={`reveal mx-auto max-w-5xl text-center text-[clamp(2.3rem,6vw,5.4rem)] ${TITLE}`}>
              Você implementa. <span className="accent">No seu ritmo.</span>
            </h2>
            <ol className="mt-12 grid border-t border-[#efe9e1]/15 md:mt-20 md:grid-cols-4">
              {STEPS.map(([title, body], i) => (
                <li key={title} className="border-b border-[#efe9e1]/15 py-7 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
                  <p className="font-display text-xl font-semibold text-bronze">{i + 1}</p>
                  <p className="mt-3 font-display text-xl font-semibold uppercase leading-[1.05] tracking-[-0.02em]">{title}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#efe9e1]/60">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Quem criou. */}
        <section id="quem" className="thread scroll-mt-10 bg-[#f6f2ec] py-20 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-10">
            <div className="photo-hover reveal arch relative mx-auto aspect-[4/5] w-full max-w-[19rem] md:max-w-md">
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
