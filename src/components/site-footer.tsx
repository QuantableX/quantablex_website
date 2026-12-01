import Link from "next/link";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { path, type Locale, type RouteKey } from "@/lib/i18n";
import { LanguageSwitch } from "@/components/language-switch";

export function SiteFooter({ locale, route }: { locale: Locale; route: RouteKey }) {
  const t = ui[locale];
  return (
    <footer className="relative mt-auto border-t border-line">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-6 px-4 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-14">
        <p className="text-sm text-muted" suppressHydrationWarning>
          © {new Date().getFullYear()} {site.name}. {t.footer.rights}
        </p>
        <nav aria-label={t.footer.privacy} className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <Link
            href={path("privacy", locale)}
            className="inline-flex min-h-11 items-center text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            {t.footer.privacy}
          </Link>
          <LanguageSwitch locale={locale} route={route} className="text-mark" />
        </nav>
      </div>
      <div aria-hidden="true" className="hatch absolute bottom-0 right-0 h-3 w-40 text-line-strong" />
    </footer>
  );
}
