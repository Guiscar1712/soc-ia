import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Catalog } from "./catalog";
import { MATERIAIS } from "./materials";
import "./material.css";

export const metadata: Metadata = {
  title: "Materiais gratuitos | SÓC.IA",
  description:
    "Skills para o Claude que eu uso no meu escritório, de graça: Obsidian, proposta de honorários, checklist de documentos, visual law, timbrado e mais.",
  openGraph: { title: "Materiais gratuitos | SÓC.IA", images: ["/material/ensaio-rosto.jpg"], locale: "pt_BR" },
};

/** Mesmo destino e UTMs do botão da Implementação em /links. */
const IMPLEMENTACAO =
  "https://implementacao.metodosocia.com.br/?utm_source=instagram&utm_medium=bio&utm_campaign=link-na-bio&utm_content=implementacao";

const NAO_PRECISA = ["Saber programar", "Trocar o sistema do escritório", "Parar a operação para começar"];
const PRECISA = ["Claude, no computador", "Um problema que se repete", "Vontade de resolver hoje"];

const TITLE = "font-display font-semibold uppercase leading-[0.92] tracking-[-0.035em] text-balance";
const EYEBROW = "flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.26em]";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 ${down ? "rotate-[135deg]" : ""}`} aria-hidden="true">
      <path d="M5 19 19 5M9 5h10v10" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

/** Assinatura oficial, sem subtítulo. */
function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className="h-auto w-8" title="" />
      <span className="font-display text-[22px] font-bold tracking-[0.02em]">
        <span className="text-bronze">SÓC</span>.IA
      </span>
    </span>
  );
}

function Pill({ src, alt, pos }: { src: string; alt: string; pos: string }) {
  return (
    <span className="photo-hover pill-in relative mx-[0.12em] inline-block h-[0.78em] w-[1.7em] overflow-hidden rounded-full align-[-0.06em]">
      <Image src={src} alt={alt} fill sizes="240px" className="object-cover" style={{ objectPosition: pos }} />
    </span>
  );
}

export default function MaterialPage() {
  return (
    <div className="mat">
      <SmoothScroll />
      <header className="absolute inset-x-0 top-0 z-30 text-[#efe9e1]">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 md:h-20 md:px-10">
          <Link href="/links" aria-label="SÓC.IA, voltar aos links" className="flex min-h-11 items-center">
            <Wordmark />
          </Link>
          <nav className="ml-auto hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#efe9e1]/70 md:flex" aria-label="Seções">
            <a href="#por-que" className="hover:text-[#efe9e1]">Por que de graça</a>
            <a href="#quem" className="hover:text-[#efe9e1]">Quem entrega</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Abertura: a Nathalia à direita, a oferta à esquerda e a marca inteira assentada na base. */}
        <section className="relative z-10 flex min-h-svh flex-col bg-ink text-[#efe9e1]">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-0 h-[88%] w-full -translate-x-1/2 md:left-[62%] md:w-[42%]">
              <Image
                src="/material/ensaio-rosto.jpg"
                alt="Nathalia Fava de blazer branco, inclinada para a câmera"
                fill
                priority
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover object-[50%_12%]"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(0deg,var(--ink)_26%,rgb(12_10_8/0.72)_48%,transparent_74%)] md:bg-[linear-gradient(0deg,var(--ink)_4%,transparent_45%),linear-gradient(90deg,var(--ink),transparent_22%,transparent_80%,var(--ink))]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-[30vw] pt-[19rem] md:justify-center md:px-10 md:pb-[19vw] md:pt-28">
            <div className="rise max-w-[23rem] md:max-w-[40vw] lg:max-w-[30rem] [animation-delay:150ms]">
              <h1 className={`text-[clamp(2rem,3.9vw,3.7rem)] ${TITLE}`}>
                Pegue de graça o que eu uso para o meu escritório <span className="accent">andar sem mim.</span>
              </h1>
              <p className="mt-5 max-w-[27rem] text-[16px] font-light leading-relaxed text-[#efe9e1]/80 md:mt-6 md:text-[17px]">
                {MATERIAIS.length} skills prontas para o Claude. Você escolhe, baixa e usa hoje. Não é curso, não tem
                aula para assistir antes.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 md:mt-9">
                <a
                  href="#materiais"
                  className="inline-flex min-h-14 items-center gap-3 rounded-[4px] bg-bronze px-7 font-display text-[15px] font-bold uppercase text-ink transition-colors hover:bg-[#e2c9a0]"
                >
                  Ver os materiais <Arrow down />
                </a>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[20%]" aria-hidden="true">
            <p className="rise select-none whitespace-nowrap text-center font-display text-[21vw] font-bold leading-[0.74] tracking-[-0.055em] text-bronze">
              SÓC.IA
            </p>
          </div>
        </section>

        {/* Por que de graça: a lógica da oferta, dita sem rodeio. */}
        <section id="por-que" className="scroll-mt-10 bg-[#f6f2ec] pb-20 pt-[16vw] md:pb-32 md:pt-[9vw]">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <h2 className={`reveal mx-auto mt-10 max-w-5xl text-center text-[clamp(2.1rem,6.2vw,5.8rem)] tracking-[-0.04em] ${TITLE}`}>
              O material{" "}
              <Pill src="/material/ensaio-humana.jpg" alt="Nathalia Fava sorrindo, com as mãos juntas" pos="50% 22%" /> é
              gratuito. <span className="accent">Você só paga</span> se quiser{" "}
              <Pill src="/material/ensaio-historia.jpg" alt="Nathalia Fava sorrindo para a câmera" pos="50% 24%" />{" "}
              <span className="accent">que eu implemente.</span>
            </h2>
            <div className="mt-12 grid gap-6 border-t border-ink/15 pt-8 md:mt-24 md:grid-cols-3 md:gap-8">
              <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-[#5f5348]">
                Por que é de graça o que funciona no meu escritório?
              </p>
              <p className="text-[16px] leading-relaxed text-[#5f5348] md:text-[15px]">
                Porque a melhor forma de mostrar que eu sei resolver o seu problema é resolver um deles agora, sem
                cobrar nada por isso.
              </p>
              <p className="text-[16px] leading-relaxed text-[#5f5348] md:text-[15px]">
                Se o material resolver, ótimo: seu escritório já anda melhor. Se você quiser tudo montado, eu
                implemento. Nos dois casos você sai melhor do que entrou.
              </p>
            </div>
          </div>
        </section>

        {/* A biblioteca: todos os materiais. */}
        <section id="materiais" className="thread scroll-mt-10 bg-[#efe9e1] py-20 md:py-36">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <p className={`${EYEBROW} text-[#9a6236]`}>
              {MATERIAIS.length} materiais · todos gratuitos
              <span className="h-px w-16 bg-current opacity-40" aria-hidden="true" />
            </p>
            <h2 className={`reveal mt-7 max-w-4xl text-[clamp(2.3rem,5.6vw,4.8rem)] ${TITLE}`}>
              Escolha o problema. <span className="accent">Leve a solução.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-[#5f5348]">
              Cada skill resolve uma coisa só. Abra, veja o que ela faz e baixe. Todas vêm com o guia “Leia primeiro”,
              com a instalação passo a passo.
            </p>
            <div className="mt-10 md:mt-14">
              <Catalog items={MATERIAIS} />
            </div>
            <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-[#5f5348]">
              IA exige revisão humana. Confira o que cada skill entregar antes de enviar ao cliente ou protocolar. A
              responsabilidade pelo texto final é sua.
            </p>
          </div>
        </section>

        {/* Esforço: o que não precisa e o que precisa. */}
        <section className="thread dark py-20 md:py-36">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
            <h2 className={`reveal max-w-4xl text-[clamp(2.3rem,5.6vw,4.8rem)] ${TITLE}`}>
              Você não precisa entender <span className="accent">de tecnologia.</span>
            </h2>
            <div className="mt-12 grid gap-10 md:mt-14 md:grid-cols-2 md:gap-16">
              {(
                [
                  ["Não precisa", NAO_PRECISA, "text-[#efe9e1]/45 line-through decoration-[#efe9e1]/25"],
                  ["Precisa", PRECISA, "text-[#efe9e1]"],
                ] as const
              ).map(([label, items, tone]) => (
                <div key={label}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#e0aa78]">{label}</p>
                  <ul className="mt-5 border-b border-[#efe9e1]/15">
                    {items.map((item) => (
                      <li
                        key={item}
                        className={`border-t border-[#efe9e1]/15 py-5 font-display text-[clamp(1.3rem,2.4vw,2rem)] font-semibold uppercase leading-[1.05] tracking-[-0.02em] ${tone}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quem entrega. */}
        <section id="quem" className="thread scroll-mt-10 bg-[#efe9e1] py-20 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-10">
            <div className="photo-hover reveal arch relative mx-auto aspect-[4/5] w-full max-w-[19rem] md:max-w-md">
              <Image
                src="/material/ensaio-humana.jpg"
                alt="Nathalia Fava sorrindo, com as mãos juntas"
                fill
                sizes="(min-width: 768px) 50vw, 80vw"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <div className="max-w-lg">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9a6236]">Quem entrega</p>
              <h2 className={`mt-6 text-[clamp(2.2rem,4vw,3.4rem)] ${TITLE}`}>
                Eu fiz isso primeiro <span className="accent">no meu escritório.</span>
              </h2>
              <div className="mt-8 space-y-5 text-lg font-light leading-relaxed text-[#5f5348]">
                <p>
                  Sou Nathalia Fava, advogada e sócia do Fava &amp; Vitorino. Antes de entregar qualquer coisa para outro
                  escritório, eu organizo e testo na minha própria rotina.
                </p>
                <p>Por isso o material é direto. É o começo do que eu monto nos escritórios que implemento.</p>
              </div>
              <p className="hook mt-10 text-3xl">Nathalia Fava</p>
            </div>
          </div>
        </section>

        {/* Fechamento: um caminho por linha (uma CTA para cada destino) e a marca de ponta a ponta no fim. */}
        <section className="thread dark overflow-hidden">
          <div className="relative">
            <div className="absolute inset-y-0 right-0 hidden w-[38%] md:block">
              <Image
                src="/material/ensaio-fechamento.jpg"
                alt="Nathalia Fava em pé, dentro de um círculo de luz"
                fill
                sizes="38vw"
                className="object-cover object-[50%_20%]"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(to_right,var(--ink),transparent_40%),linear-gradient(to_top,var(--ink),transparent_30%)]"
                aria-hidden="true"
              />
            </div>
            <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 md:px-10 md:pt-40">
              <div className="md:w-[62%]">
                <h2 className={`text-[clamp(2.3rem,5.4vw,4.8rem)] ${TITLE}`}>
                  Usou e quer <span className="accent">o resto montado?</span>
                </h2>
                <ul className="mt-12 border-t border-[#efe9e1]/15 md:mt-14">
                  {[
                    ["Caixa Preta SÓC.IA", "Mais skills, prompts e guias prontos para você instalar sozinha. R$ 97, pagamento único.", "/"],
                    ["Implementação SÓC.IA", "Em 30 dias, implemento inteligência artificial personalizada no seu escritório, transformando seus processos e padrões em uma operação mais eficiente e automatizada.", IMPLEMENTACAO],
                  ].map(([name, what, href]) => (
                    <li key={name} className="border-b border-[#efe9e1]/15">
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                        className="group relative flex items-center justify-between gap-5 overflow-hidden py-6 md:py-7"
                      >
                        <span
                          className="absolute inset-0 origin-bottom scale-y-0 bg-bronze transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-y-100"
                          aria-hidden="true"
                        />
                        <span className="relative transition-[transform,color] duration-300 group-hover:translate-x-4 group-hover:text-ink">
                          <span className="block font-display text-[clamp(1.35rem,2.6vw,2.2rem)] font-semibold uppercase leading-[1.02] tracking-[-0.02em]">
                            {name}
                          </span>
                          <span className="mt-2 block max-w-md text-[15px] leading-snug text-[#efe9e1]/60 transition-colors duration-300 group-hover:text-ink/75 md:text-base">
                            {what}
                          </span>
                        </span>
                        <span className="relative mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#efe9e1]/25 transition-colors duration-300 group-hover:border-ink group-hover:text-ink">
                          <Arrow />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p
            className="pointer-events-none mt-16 -mb-[0.2em] select-none whitespace-nowrap text-center font-display text-[33vw] font-bold leading-[0.8] tracking-[-0.05em] text-bronze/90 md:mt-20"
            aria-hidden="true"
          >
            SÓC.IA
          </p>
        </section>
      </main>
    </div>
  );
}
