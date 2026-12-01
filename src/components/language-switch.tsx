"use client";

import type { MouseEvent } from "react";
import { ui } from "@/content/ui";
import { path, type Locale, type RouteKey } from "@/lib/i18n";

/**
 * Links to the same page in the other language. A click switches live: the
 * URL changes through history.replaceState, Next updates usePathname, and
 * every text re-renders in the other language without a reload, so the
 * visitor stays on the same sheet. The static HTML of each URL is unchanged
 * (crawlers, reloads, no JavaScript), and a modified click (new tab) is a
 * plain link. Colour comes from the parent (`className`); the current
 * language is lit.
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

  const switchLive = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.replaceState(null, "", path(route, other) + window.location.hash);
  };

  return (
    <a
      href={path(route, other)}
      hrefLang={other}
      lang={other}
      onClick={switchLive}
      className={`group inline-flex min-h-11 items-center text-sm font-normal uppercase tracking-label ${className}`}
    >
      <span className="sr-only">{`${t.label}: ${t.switchTo}`}</span>
      <span aria-hidden="true">
        {/* 70% keeps the other language at 4.5:1 or more in both themes. */}
        <span className={locale === "en" ? undefined : "opacity-70 transition-opacity group-hover:opacity-100"}>EN</span>
        <span className="px-1.5 opacity-35">/</span>
        <span className={locale === "de" ? undefined : "opacity-70 transition-opacity group-hover:opacity-100"}>DE</span>
      </span>
    </a>
  );
}
