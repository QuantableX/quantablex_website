import type { ReactNode } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { lexend } from "@/lib/fonts";
import { themeScript } from "@/lib/theme";

/**
 * The <html> document both root layouts share. EN and DE are separate root
 * layouts so that each page carries the right `lang` in its static HTML.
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
        <a
          href="#main"
          className="fixed left-4 top-4 z-50 -translate-y-24 bg-slab px-4 py-3 text-sm font-normal text-ground transition-transform focus-visible:translate-y-0"
        >
          {ui[locale].skip}
        </a>
        {children}
      </body>
    </html>
  );
}
