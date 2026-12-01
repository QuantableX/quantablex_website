import { ui } from "@/content/ui";
import { path, type Locale, type RouteKey } from "@/lib/i18n";

/**
 * Links to the same page in the other language. A plain <a>: EN and DE are
 * separate root layouts, so switching is a full page load anyway.
 * Colour comes from the parent (`className`); the current language is lit.
 */
export function LanguageSwitch({
  locale,
  route,
  className = "text-ink",
}: {
  locale: Locale;
  route: RouteKey;
  className?: string;
}) {
  const other: Locale = locale === "en" ? "de" : "en";
  const t = ui[locale].language;
  return (
    <a
      href={path(route, other)}
      hrefLang={other}
      lang={other}
      className={`group inline-flex min-h-11 items-center text-sm font-normal uppercase tracking-label ${className}`}
    >
      <span className="sr-only">{`${t.label}: ${t.switchTo}`}</span>
      <span aria-hidden="true">
        <span className={locale === "en" ? undefined : "opacity-55 transition-opacity group-hover:opacity-100"}>EN</span>
        <span className="px-1.5 opacity-35">/</span>
        <span className={locale === "de" ? undefined : "opacity-55 transition-opacity group-hover:opacity-100"}>DE</span>
      </span>
    </a>
  );
}
