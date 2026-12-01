import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { lexend } from "@/lib/fonts";
import { LocaleSync, SkipLink } from "@/components/locale-sync";
import { placeScript } from "@/lib/sheet-place";
import { themeScript } from "@/lib/theme";

/**
 * The <html> document both root layouts share. EN and DE are separate root
 * layouts so that each page carries the right `lang` in its static HTML.
 * After a live language switch, LocaleSync updates lang, title and description.
 */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} data-theme="dark" className={lexend.variable} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router root layout: a plain <head> is the documented way */}
      <head>
        {/* The site has its own dark and light theme: tells the Dark Reader
            extension not to restyle it (its edits also break hydration). */}
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-ground text-mark">
        <SkipLink />
        <LocaleSync />
        {children}
        {/* After the sheets, before the first paint: reload returns to the sheet in view. */}
        <script dangerouslySetInnerHTML={{ __html: placeScript }} />
      </body>
    </html>
  );
}
