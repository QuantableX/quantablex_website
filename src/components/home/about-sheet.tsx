import type { CSSProperties } from "react";
import { home, stages } from "@/content/home";
import type { Locale } from "@/lib/i18n";
import { SameSize } from "@/components/same-size";

/** Who is behind the label, and the tools per stage (echoes the hero wall). */
export function AboutSheet({ locale }: { locale: Locale }) {
  const t = home[locale].about;
  const rows = Math.max(...stages.map((stage) => t.tools[stage].length));
  return (
    <section id="about" data-tone="raised" aria-labelledby="about-title" className="sheet bg-raised">
      <div className="sheet-inner">
        <div className="mx-auto grid w-full max-w-[90rem] gap-x-14 gap-y-14 px-4 pb-20 pt-28 sm:px-8 lg:h-full lg:grid-cols-12 lg:items-center lg:px-14 lg:py-20">
          <div className="reveal lg:col-span-5">
            <h2 id="about-title" className="whitespace-pre-line text-[clamp(2.5rem,1.4rem+4vw,5.5rem)] font-medium leading-[1] tracking-tight text-ink">
              <SameSize locale={locale} render={(l) => home[l].about.heading} />
            </h2>
            <SameSize
              block
              locale={locale}
              className="mt-8 max-w-[44ch] text-lg leading-relaxed text-mark"
              render={(l) => (
                <div className="space-y-5">
                  {home[l].about.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              )}
            />
          </div>

          <div className="reveal lg:col-span-7">
            <h3 className="sr-only">{t.toolsLabel}</h3>
            {/* Subgrid rows line the three columns up row by row, even where a tool wraps. */}
            <div
              className="grid gap-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-0 sm:[grid-template-rows:auto_repeat(var(--items),auto)] lg:gap-x-10"
              style={{ "--items": rows, "--rows": rows + 1 } as CSSProperties}
            >
              {stages.map((stage) => (
                <div key={stage} className="sm:grid sm:grid-rows-subgrid sm:[grid-row:span_var(--rows)]">
                  <h4 className="flex items-center gap-3 border-b border-line-strong pb-4 text-xl font-medium uppercase tracking-[0.06em] text-ink">
                    <span aria-hidden="true" className="block h-3 w-5 -skew-x-20 bg-slab" />
                    {stage}
                  </h4>
                  <ul className="mt-2 sm:mt-0 sm:grid sm:grid-rows-subgrid sm:[grid-row:span_var(--items)]">
                    {t.tools[stage].map((_, i) => (
                      <li key={i} className="border-b border-line py-3 text-mark lg:py-[clamp(0.625rem,1.8vh,1rem)] lg:text-lg">
                        <SameSize locale={locale} render={(l) => home[l].about.tools[stage][i]} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden max-lg:hidden">
          <div className="absolute -left-16 top-24 h-12 w-[clamp(10rem,22vw,22rem)] -skew-x-[30deg] border-[1.5px] border-mark/60" />
          <div className="hatch absolute left-[clamp(11rem,24vw,24rem)] top-[7.6rem] h-5 w-[clamp(8rem,16vw,15rem)] text-mark/50" />
          <div className="hatch absolute bottom-10 right-0 h-5 w-[clamp(10rem,22vw,20rem)] text-mark/60" />
        </div>
        <span aria-hidden="true" className="sheet-shade" />
      </div>
    </section>
  );
}
