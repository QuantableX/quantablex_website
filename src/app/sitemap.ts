import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { routes } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).flatMap((route) =>
    (["en", "de"] as const).map((locale) => ({
      url: `${site.url}${route[locale]}`,
      alternates: {
        languages: { en: `${site.url}${route.en}`, de: `${site.url}${route.de}` },
      },
    })),
  );
}
