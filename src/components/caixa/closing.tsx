import Image from "next/image";
import Link from "next/link";
import { SKILLS } from "@/components/box-carousel";
import { PRICE_VALUE, REQUIREMENTS } from "@/components/ui";
import { Arrow, BuyLink, EYEBROW, PriceLine, TITLE } from "./parts";
import { EBOOK_PAGES, EBOOKS, FAQ, FOR_WHOM, NOT_INCLUDED } from "./content";

const UTM = "utm_source=site&utm_medium=caixa-preta&utm_campaign=pagina-de-vendas";

/** Os outros caminhos, no fim da página: cada um leva para a página do próprio produto. */
const OTHER_PATHS: [string, string, string][] = [
  ["Prefere que eu implemente com você?", "Implementação SÓC.IA", `https://implementacao.metodosocia.com.br/?${UTM}&utm_content=implementacao`],
  ["Quer a marca e os posts no mesmo padrão?", "Design System SÓC.IA", `https://design.metodosocia.com.br/?${UTM}&utm_content=design-system`],
];

/** Preço dividido pelo número de ferramentas e materiais, arredondado para cima. */
const PER_ITEM = Math.ceil(Number(PRICE_VALUE.replace(/\D/g, "")) / (SKILLS.length + EBOOKS.length));

const INCLUDED = [
  `${SKILLS.length} skills com arquivo de instalação e guia de uso`,
  "Boas-vindas e Guia de início",
  "Mapa do caso e Manual do Claude para o escritório",
  "30 prompts para copiar e adaptar",
  "Como criar seu primeiro projeto, com 5 POPs de exemplo",
  "Playbook de Captação em 4 etapas",
  "E-book: 15 formas de prospectar, dentro da ética",
  "E-book: indicadores para crescer como empresa",
];

function Dash() {
  return <span className="mt-[0.75em] h-px w-4 shrink-0 bg-bronze" aria-hidden="true" />;
}

/** A oferta: tudo o que vem, para quem é, o que não faz parte e o preço. */
export function Offer() {
  return (
    <section id="oferta" className="thread dark scroll-mt-16 py-20 md:py-36">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-10">
        <div className="md:col-span-7">
          <p className={`${EYEBROW} text-bronze`}>
            A oferta
            <span className="h-px w-16 bg-current opacity-40" aria-hidden="true" />
          </p>
          <h2 className={`mt-7 text-[clamp(2.3rem,5.4vw,4.8rem)] ${TITLE}`}>
            Tudo isso <span className="accent">por {PRICE_VALUE}, uma vez.</span>
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {INCLUDED.map((item) => (
              <li key={item} className="flex gap-4 text-[17px] leading-relaxed text-[#efe9e1]/85">
                <Dash />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-14 max-w-xl">
            <p className="font-display text-2xl font-semibold uppercase leading-[1.05] tracking-[-0.02em]">
              Por que só <span className="accent">{PRICE_VALUE}?</span>
            </p>
            <p className="mt-4 text-[17px] font-light leading-relaxed text-[#efe9e1]/75">
              Porque aqui quem implementa é você. Não tem aula, reunião nem a minha equipe dentro da sua operação: tem as
              ferramentas, os manuais e os guias. Quando sou eu que implemento, é a Implementação SÓC.IA, outro
              serviço.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 sm:gap-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">Para quem é</p>
              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[#efe9e1]/75">
                {FOR_WHOM.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#efe9e1]/50">Não faz parte da compra</p>
              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[#efe9e1]/50">
                {NOT_INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="md:sticky md:top-24 md:pt-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">Caixa Preta SÓC.IA</p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#efe9e1]/65">
              {SKILLS.length} ferramentas, {EBOOKS.length} materiais e {EBOOK_PAGES} páginas. Um pagamento, sem mensalidade.
              Dá menos de R$ {PER_ITEM} por ferramenta ou material.
            </p>
            <PriceLine big className="mt-6" />
            <BuyLink className="mt-8 w-full" />
            <p className="mt-4 text-[13px] leading-relaxed text-[#efe9e1]/55">
              {REQUIREMENTS}{" "}
              <Link href="/privacidade" className="underline underline-offset-2 hover:text-[#efe9e1]">
                Política de Privacidade
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Dúvidas: details nativo, sem JavaScript. */
export function Faq() {
  return (
    <section id="duvidas" className="thread scroll-mt-16 bg-[#efe9e1] py-20 md:py-32">
      <div className="mx-auto w-full max-w-4xl px-5 md:px-10">
        <h2 className={`text-center text-[clamp(2.3rem,5.4vw,4.4rem)] ${TITLE}`}>
          Perguntas que <span className="accent">sempre aparecem.</span>
        </h2>
        <div className="mt-10 border-b border-ink/15 md:mt-14">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-t border-ink/15">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-lg font-semibold uppercase leading-[1.1] tracking-[-0.01em] md:text-xl">{q}</span>
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/25 text-lg transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-[17px] font-light leading-relaxed text-[#5f5348]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Fechamento: a compra, o caminho para a Implementação e a marca de ponta a ponta. */
export function Closing() {
  return (
    <section className="thread dark overflow-hidden">
      <div className="relative">
        <div className="absolute inset-y-0 right-0 hidden w-[38%] md:block">
          <Image
            src="/caixa/fechamento.jpg"
            alt="Nathalia Fava em pé, de terno branco, dentro de um círculo de luz"
            fill
            sizes="38vw"
            className="object-cover object-[50%_12%]"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(to_right,var(--ink),transparent_40%),linear-gradient(to_top,var(--ink),transparent_30%)]"
            aria-hidden="true"
          />
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 md:px-10 md:pt-40">
          <div className="md:w-[62%]">
            <h2 className={`text-[clamp(2.3rem,5.4vw,4.8rem)] ${TITLE}`}>
              Você pode explicar de novo amanhã. <span className="accent">Ou ensinar uma vez.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg font-light leading-relaxed text-[#efe9e1]/75">
              Escolha a tarefa que mais se repete e comece por ela hoje. O resto da Caixa Preta SÓC.IA fica guardado
              para a próxima.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <BuyLink className="w-full sm:w-auto" />
              <PriceLine />
            </div>

            <ul className="mt-14 border-t border-[#efe9e1]/15 md:mt-20">
              {OTHER_PATHS.map(([question, name, href]) => (
                <li key={name} className="border-b border-[#efe9e1]/15">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    className="group relative flex items-center justify-between gap-5 overflow-hidden py-6 md:py-7"
                  >
                    <span
                      className="absolute inset-0 origin-bottom scale-y-0 bg-bronze transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-y-100"
                      aria-hidden="true"
                    />
                    <span className="relative transition-[transform,color] duration-300 group-hover:translate-x-4 group-hover:text-ink">
                      <span className="block font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-[#efe9e1]/55 transition-colors duration-300 group-hover:text-ink/70">
                        {question}
                      </span>
                      <span className="mt-2 block font-display text-[clamp(1.35rem,2.6vw,2.2rem)] font-semibold uppercase leading-[1.02] tracking-[-0.02em]">
                        {name}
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
      {/* folga para o botão fixo do celular não cobrir a marca */}
      <div className="h-20 md:hidden" aria-hidden="true" />
    </section>
  );
}
