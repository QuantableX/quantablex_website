import type { Metadata } from "next";
import { privacy } from "@/content/privacy";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { alternates, type Locale, type RouteKey } from "@/lib/i18n";

/** Title and description of a page. LocaleSync reuses them when the language switches live. */
export function pageText(locale: Locale, route: RouteKey) {
  const title = route === "privacy" ? `${privacy[locale].title} — ${site.name}` : ui[locale].meta.title;
  return { title, description: ui[locale].meta.description };
}

export function pageMetadata(locale: Locale, route: RouteKey): Metadata {
  const { title, description } = pageText(locale, route);
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: alternates(route, locale),
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      locale: locale === "de" ? "de_DE" : "en_US",
      url: alternates(route, locale).canonical,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
