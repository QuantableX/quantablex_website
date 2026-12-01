import Link from "next/link";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { path, type Locale } from "@/lib/i18n";
import { ArrowUpRight } from "@/components/icons";
import { LanguageSwitch } from "@/components/language-switch";
import { SameSize } from "@/components/same-size";

/** The close: the two ways to reach QuantableX, set as large as the stages. */
export function ContactSheet({ locale }: { locale: Locale }) {
  const t = home[locale].contact;
  const f = ui[locale];
  const links = [
    { name: "GitHub", href: site.links.github, detail: t.github },
    { name: "LinkedIn", href: site.links.linkedin, detail: t.linkedin },
  ];
  return (
    <section id="contact" data-tone="ground" aria-labelledby="contact-title" className="sheet">
      <div className="sheet-inner flex flex-col">
        <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-center px-4 pb-16 pt-28 sm:px-8 lg:px-14">
          <h2 id="contact-title" className="reveal text-balance text-[clamp(1.5rem,1rem+2vw,2.75rem)] font-normal leading-tight text-ink">
            <SameSize locale={locale} render={(l) => home[l].contact.body} />
          </h2>
          <ul className="reveal mt-10 border-t border-line-strong lg:mt-[clamp(2rem,6vh,4rem)]">
            {links.map((link) => (
              <li key={link.name} className="border-b border-line-strong">
                <a href={link.href} target="_blank" rel="noopener" className="contact-row group relative grid items-center gap-x-8 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:py-0 sm:pr-6 lg:h-[clamp(6rem,17vh,10rem)] lg:pr-10">
                  <span aria-hidden="true" className="contact-slab" />
                  <span className="relative text-[clamp(3rem,1.6rem+6vw,7.5rem)] font-medium uppercase leading-none tracking-[0.02em]">
                    {link.name}
                  </span>
                  <span className="contact-detail relative mt-2 inline-flex items-center gap-3 text-base sm:mt-0">
                    {link.detail}
                    <ArrowUpRight className="size-6" />
                  </span>
                  <span className="sr-only">({f.external})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-[90rem] flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} {site.name}. <SameSize inline locale={locale} render={(l) => ui[l].footer.rights} />
            </p>
            <div className="flex items-center gap-8">
              <Link href={path("privacy", locale)} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">
                <SameSize locale={locale} className="text-right" render={(l) => ui[l].footer.privacy} />
              </Link>
              <LanguageSwitch locale={locale} route="home" className="text-ink" />
            </div>
          </div>
        </footer>
        <div aria-hidden="true" className="hatch pointer-events-none absolute right-0 top-28 h-5 w-[clamp(8rem,18vw,16rem)] text-mark/60 max-sm:hidden" />
        <span aria-hidden="true" className="sheet-shade" />
      </div>
    </section>
  );
}
