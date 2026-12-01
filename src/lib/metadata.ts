import type { Metadata } from "next";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { alternates, type Locale, type RouteKey } from "@/lib/i18n";

export function pageMetadata(
  locale: Locale,
  route: RouteKey,
  overrides: { title?: string; description?: string } = {},
): Metadata {
  const title = overrides.title ? `${overrides.title} — ${site.name}` : ui[locale].meta.title;
  const description = overrides.description ?? ui[locale].meta.description;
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
