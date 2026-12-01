"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ui } from "@/content/ui";
import { localeOf, routeOf } from "@/lib/i18n";
import { pageText } from "@/lib/metadata";
import { useLocale } from "@/lib/use-locale";

/**
 * Keeps the document in step with the language in the URL after a live
 * switch: <html lang>, the title and the description. The static HTML of
 * each URL already carries the right ones.
 */
export function LocaleSync() {
  const pathname = usePathname();
  useEffect(() => {
    const locale = localeOf(pathname);
    document.documentElement.lang = locale;
    const route = routeOf(pathname);
    if (!route) return;
    const { title, description } = pageText(locale, route);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [pathname]);
  return null;
}

export function SkipLink() {
  const locale = useLocale();
  return (
    <a
      href="#main"
      className="fixed left-4 top-4 z-50 -translate-y-24 bg-slab px-4 py-3 text-sm font-normal text-ground transition-transform focus-visible:translate-y-0"
    >
      {ui[locale].skip}
    </a>
  );
}
