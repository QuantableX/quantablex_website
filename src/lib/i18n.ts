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

/** The language of a URL path: everything under /de/ is German. */
export function localeOf(pathname: string): Locale {
  return /^\/de(\/|$)/.test(pathname) ? "de" : "en";
}

/** The page a URL path shows, in either language (trailing slash optional). */
export function routeOf(pathname: string): RouteKey | undefined {
  const bare = (p: string) => p.replace(/\/+$/, "") || "/";
  const target = bare(pathname);
  return (Object.keys(routes) as RouteKey[]).find((route) =>
    locales.some((locale) => bare(routes[route][locale]) === target),
  );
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
