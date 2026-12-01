import Image from "next/image";
import { home } from "@/content/home";
import type { Project } from "@/content/projects";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { ArrowUpRight, Download } from "@/components/icons";
import { AppSlideshow } from "@/components/home/app-slideshow";
import { SameSize } from "@/components/same-size";
import { Wordmark } from "@/components/wordmark";

/** One sheet per project: wordmark, claim, facts and links, then the work itself. */
export function ProjectSheet({ project, locale }: { project: Project; locale: Locale }) {
  const t = home[locale].project;
  const headingId = `${project.slug}-title`;
  return (
    <section id={project.slug} data-tone="ground" aria-labelledby={headingId} className="sheet">
      <div className="sheet-inner">
        <div className="project-grid mx-auto grid w-full max-w-[90rem] gap-x-14 gap-y-12 px-4 pb-20 pt-28 sm:px-8 lg:h-full lg:max-w-none lg:grid-cols-[var(--copy)_minmax(0,1fr)] lg:items-center lg:gap-x-12 lg:pb-12 lg:pl-(--edge) lg:pr-(--edge-right) lg:pt-[6.5rem]">
          <div className="reveal">
            <h2 id={headingId}>
              <Wordmark src={project.wordmark.src} name={project.name} className="h-[clamp(1.75rem,1rem+3.5vw,3.25rem)] lg:h-[clamp(2.25rem,6vh,3.75rem)]" />
            </h2>
            <p className="mt-8 whitespace-pre-line text-[clamp(1.375rem,0.9rem+1.5vw,2.125rem)] font-normal leading-[1.25] text-ink lg:mt-[clamp(1.25rem,3.5vh,2.5rem)] lg:text-(length:--summary-size)">
              <SameSize locale={locale} render={(l) => project.summary[l]} />
            </p>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-muted lg:text-(length:--lede-size)">
              <SameSize locale={locale} render={(l) => project.description[l]} />
            </p>

            <dl className="mt-8 border-t border-line lg:mt-[clamp(1.5rem,4vh,2.5rem)]">
              <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-line py-3">
                <dt className="text-xs uppercase leading-6 tracking-label text-dim">{t.stack}</dt>
                <dd className="text-sm leading-6 text-mark min-[87.5rem]:text-base">{project.stack.join(" · ")}</dd>
              </div>
              {project.platforms ? (
                <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-line py-3">
                  <dt className="text-xs uppercase leading-6 tracking-label text-dim">{t.platforms}</dt>
                  <dd className="text-sm leading-6 text-mark min-[87.5rem]:text-base">{project.platforms.join(" · ")}</dd>
                </div>
              ) : null}
            </dl>

            <ul className="mt-8 grid w-fit grid-cols-2 gap-3 lg:mt-[clamp(1.5rem,4vh,2.5rem)]">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className={`slab-button w-full justify-center ${link.primary ? "slab-button--primary" : ""}`}
                  >
                    {link.label[locale]}
                    {link.href.includes("/releases") ? (
                      <Download className="size-4" />
                    ) : (
                      <ArrowUpRight className="size-4" />
                    )}
                    <span className="sr-only">({ui[locale].external})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal">
            {project.parts?.some((part) => part.image) ? (
              <AppSlideshow project={project} locale={locale} />
            ) : (
              <>
                {project.image ? (
                  <figure className="project-frame relative">
                    {/* The screenshot has no frame: its dark background fades into
                        the page on every side (.blend). The image carries extra
                        dark margin of its own (see projects.ts), so only that
                        margin fades, never the content. */}
                    <div className="blend lg:mx-auto lg:w-fit lg:max-w-full">
                      <Image
                        src={project.image.src}
                        alt={project.image.alt[locale]}
                        width={project.image.width}
                        height={project.image.height}
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="block h-auto w-full lg:max-h-[min(54vh,calc(100dvh-22.5rem))] lg:w-auto lg:max-w-full"
                      />
                    </div>
                  </figure>
                ) : null}

                {project.parts?.length ? (
                  <div className="mt-8 lg:mt-[clamp(1.25rem,3.5vh,2.25rem)]">
                    <h3 className="text-xs uppercase tracking-label text-dim">{t.parts}</h3>
                    <ul className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
                      {project.parts.map((part) => (
                        <li
                          key={part.name}
                          className="group flex items-center justify-between gap-6 border-b border-line py-3.5 lg:py-[clamp(0.625rem,1.6vh,1rem)]"
                        >
                          <Wordmark
                            src={part.wordmark}
                            name={part.name}
                            className="h-[1.125rem] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                          />
                          <SameSize locale={locale} className="text-right text-sm text-dim" render={(l) => part.label[l]} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
        {/* Banner decor on the copy side, mirroring the hero's right-hand set:
            a frame and a hatch strip off the top-left, a slab and a hatch strip
            off the bottom-left. The work column has the right side to itself. */}
        <div aria-hidden="true" data-decor className="pointer-events-none absolute inset-0 overflow-hidden max-lg:hidden">
          <div className="absolute -left-16 top-24 h-12 w-[clamp(10rem,20vw,20rem)] -skew-x-[30deg] border-[1.5px] border-mark/70" />
          <div className="hatch absolute left-[clamp(10.5rem,22vw,22rem)] top-[7.6rem] h-5 w-[clamp(7rem,13vw,12rem)] text-mark/60" />
          <div className="absolute -left-10 bottom-0 h-[clamp(2.5rem,7vh,4.5rem)] w-[clamp(8rem,16vw,16rem)] -skew-x-[30deg] bg-slab" />
          <div className="hatch absolute bottom-3 left-[clamp(8.5rem,17vw,17rem)] h-5 w-[clamp(7rem,13vw,13rem)] text-mark/70" />
        </div>
        <span aria-hidden="true" className="sheet-shade" />
      </div>
    </section>
  );
}
