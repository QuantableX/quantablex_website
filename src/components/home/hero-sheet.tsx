import type { CSSProperties } from "react";
import { home, stages } from "@/content/home";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { ArrowRight } from "@/components/icons";
import { SameSize } from "@/components/same-size";
import { Wordmark, brandWordmark } from "@/components/wordmark";

/**
 * Sheet one: the brand. QUANTABLEX, one sentence, and the three stages as a
 * wall of rows that a white slab runs through (CSS only, see .stage-*).
 */
export function HeroSheet({ locale, firstProjectId }: { locale: Locale; firstProjectId: string }) {
  return (
    <section id="top" data-tone="ground" aria-labelledby="hero-title" className="sheet">
      <div className="sheet-inner flex flex-col">
        <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-center px-4 pb-28 pt-28 sm:px-8 lg:px-14 lg:pb-24 lg:pt-24">
          <h1 id="hero-title" className="hero-rise">
            <Wordmark
              src={brandWordmark}
              name={site.name}
              className="h-auto w-full max-w-[34rem] sm:h-[clamp(3rem,8.5vh,5.75rem)] sm:w-auto sm:max-w-none"
            />
          </h1>
          <p className="hero-rise mt-6 max-w-[32ch] text-lg text-mark sm:mt-7 sm:text-[clamp(1.125rem,0.6rem+1.1vw,1.5rem)] [--rise-delay:120ms]">
            <SameSize locale={locale} render={(l) => home[l].intro} />
          </p>

          <ol aria-label={site.tagline} className="stage-wall mt-12 border-t border-line sm:mt-[clamp(2.5rem,7vh,5rem)]">
            {stages.map((stage, i) => (
              <li
                key={stage}
                className="stage relative border-b border-line"
                style={{ "--i": i } as CSSProperties}
              >
                <span aria-hidden="true" className="stage-slab" />
                <div className="relative grid items-center gap-x-8 gap-y-1 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:py-0 sm:pr-6 lg:h-[var(--row-h)] lg:pr-10">
                  <span className="stage-word block text-[clamp(2.75rem,1.4rem+5.4vw,6.25rem)] font-medium uppercase leading-none tracking-[0.02em] lg:text-[calc(var(--row-h)*0.78)]">
                    {stage}
                  </span>
                  <span className="stage-line block text-sm text-muted sm:max-w-[26ch] sm:text-right sm:text-base">
                    <SameSize locale={locale} render={(l) => home[l].stageLines[stage]} />
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <a
          href={`#${firstProjectId}`}
          className="scroll-cue group absolute bottom-6 left-4 inline-flex min-h-11 items-center gap-4 text-sm uppercase tracking-label text-muted transition-colors hover:text-ink sm:left-8 lg:left-14"
        >
          <span aria-hidden="true" className="scroll-cue-track relative block h-11 w-[3px] overflow-hidden bg-line">
            <span className="scroll-cue-bar absolute inset-x-0 top-0 block h-4 bg-mark" />
          </span>
          <SameSize locale={locale} render={(l) => home[l].seeWork} />
          <ArrowRight className="size-4 rotate-90 transition-transform group-hover:translate-y-0.5" />
        </a>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-16 top-24 h-12 w-[clamp(10rem,22vw,22rem)] -skew-x-[30deg] border-[1.5px] border-mark/80 max-sm:hidden" />
          <div className="hatch absolute right-[clamp(11rem,24vw,24rem)] top-[7.6rem] h-5 w-[clamp(8rem,16vw,15rem)] text-mark/70 max-sm:hidden" />
          <div className="absolute -right-10 bottom-0 h-[clamp(3rem,9vh,5.5rem)] w-[clamp(9rem,20vw,20rem)] -skew-x-[30deg] bg-slab" />
          <div className="hatch absolute bottom-3 right-[clamp(9.5rem,21vw,21rem)] h-5 w-[clamp(7rem,15vw,15rem)] text-mark/80" />
        </div>
        <span aria-hidden="true" className="sheet-shade" />
      </div>
    </section>
  );
}
