import { site } from "@/content/site";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { LanguageSwitch } from "@/components/language-switch";
import { SameSize } from "@/components/same-size";
import { ThemeSwitch } from "@/components/theme-switch";
import { Wordmark, brandMark } from "@/components/wordmark";

/**
 * Fixed bar over the sheets. Its background takes the colour of the sheet in
 * view (html[data-sheet-tone], set by SheetController), so nothing scrolls
 * visibly underneath it.
 */
export function SiteHeader({ locale, workId }: { locale: Locale; workId: string }) {
  const links = [
    { href: `#${workId}`, key: "work" },
    { href: "#about", key: "about" },
    { href: "#contact", key: "contact" },
  ] as const;
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-18 max-w-[90rem] items-center justify-between px-4 sm:px-8 lg:px-14">
        <a href="#top" aria-label={site.name} className="-m-2 p-2">
          <Wordmark src={brandMark} name={site.name} className="h-8" />
        </a>
        <nav aria-label={site.name} className="flex items-center gap-1 sm:gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm font-normal uppercase tracking-label text-muted transition-colors hover:text-ink"
                >
                  <SameSize locale={locale} render={(l) => ui[l].nav[link.key]} />
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitch locale={locale} route="home" className="pl-3 text-ink sm:pl-0" />
          <ThemeSwitch locale={locale} className="-mr-2.5" />
        </nav>
      </div>
    </header>
  );
}
