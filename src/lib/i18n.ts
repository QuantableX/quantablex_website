export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Every page exists once per locale; this maps a page to its path in each. */
export const routes = {
  home: { en: "/", de: "/de/" },
  privacy: { en: "/privacy/", de: "/de/datenschutz/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export function path(route: RouteKey, locale: Locale): string {
  return routes[route][locale];
}

/** hreflang alternates for a page, for the Metadata API. */
export function alternates(route: RouteKey, locale: Locale) {
  return {
    canonical: routes[route][locale],
    languages: {
      en: routes[route].en,
      de: routes[route].de,
      "x-default": routes[route].en,
    },
  };
}
