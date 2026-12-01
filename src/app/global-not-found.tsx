import type { Metadata } from "next";
import "./globals.css";
import { ArrowRight } from "@/components/icons";
import { Wordmark, brandWordmark } from "@/components/wordmark";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { lexend } from "@/lib/fonts";
import { path } from "@/lib/i18n";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = {
  title: `404 — ${ui.en.notFound.title} — ${site.name}`,
  robots: { index: false },
};

// One static 404.html serves both languages, so it speaks both.
export default function GlobalNotFound() {
  return (
    <html lang="en" data-theme="dark" className={lexend.variable} suppressHydrationWarning>
      <head>
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-ground text-mark">
        <main className="relative mx-auto flex min-h-dvh max-w-[90rem] flex-col justify-center px-4 py-24 sm:px-8 lg:px-14">
          <a href={path("home", "en")} aria-label={site.name} className="absolute left-4 top-6 py-3 sm:left-8 lg:left-14">
            <Wordmark src={brandWordmark} name={site.name} className="h-5 sm:h-6" />
          </a>
          {/* Ghost numeral, pure decoration: drawn as generated content, so it
              is not page text (the headings below say what happened). */}
          <div
            aria-hidden="true"
            className="text-[clamp(7rem,22vw,16rem)] font-medium leading-none tracking-tighter text-line-strong before:content-['404']"
          />
          <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-16">
            {(["en", "de"] as const).map((locale) => {
              const t = ui[locale].notFound;
              return (
                <section key={locale} lang={locale} className="border-t border-line pt-6">
                  {locale === "en" ? (
                    <h1 className="text-2xl font-normal text-ink">{t.title}</h1>
                  ) : (
                    <h2 className="text-2xl font-normal text-ink">{t.title}</h2>
                  )}
                  <p className="mt-3 text-muted">{t.body}</p>
                  <a
                    href={path("home", locale)}
                    className="mt-6 inline-flex min-h-11 items-center gap-3 text-sm uppercase tracking-label text-mark transition-colors hover:text-ink"
                  >
                    {t.home}
                    <ArrowRight className="size-4" />
                  </a>
                  <p>
                    <a
                      href={path("privacy", locale)}
                      className="inline-flex min-h-11 items-center text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                    >
                      {ui[locale].footer.privacy}
                    </a>
                  </p>
                </section>
              );
            })}
          </div>
          <div aria-hidden="true" className="hatch absolute bottom-10 right-0 h-5 w-56 text-line-strong" />
        </main>
      </body>
    </html>
  );
}
