"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { privacy } from "@/content/privacy";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { path } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";
import { ArrowRight } from "@/components/icons";
import { LanguageSwitch } from "@/components/language-switch";
import { SiteFooter } from "@/components/site-footer";
import { ThemeSwitch } from "@/components/theme-switch";
import { Wordmark, brandWordmark } from "@/components/wordmark";

const linkClass = "text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink";

/** Turns {email}/{github}/{linkedin} tokens and bare https URLs into links. */
function rich(text: string): ReactNode[] {
  const tokens: Record<string, { href: string; label: string }> = {
    "{email}": { href: `mailto:${site.owner.email}`, label: site.owner.email },
    "{github}": { href: site.links.github, label: "github.com/QuantableX" },
    "{linkedin}": { href: site.links.linkedin, label: "linkedin.com" },
  };
  return text.split(/(\{email\}|\{github\}|\{linkedin\}|https:\/\/\S+?(?=[\s)]|$))/g).map((part, i) => {
    const token = tokens[part];
    if (token) {
      return (
        <a key={i} href={token.href} className={linkClass}>
          {token.label}
        </a>
      );
    }
    if (part.startsWith("https://")) {
      return (
        <a key={i} href={part} className={`${linkClass} break-all`}>
          {part.replace("https://", "")}
        </a>
      );
    }
    return part;
  });
}

export function PrivacyPage() {
  const locale = useLocale();
  const policy = privacy[locale];
  const t = ui[locale];
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex h-18 max-w-[90rem] items-center justify-between px-4 sm:px-8 lg:px-14">
          <Link href={path("home", locale)} aria-label={site.name} className="py-3">
            <Wordmark src={brandWordmark} name={site.name} className="h-5 sm:h-6" />
          </Link>
          <div className="flex items-center gap-1 sm:gap-6">
            <LanguageSwitch locale={locale} route="privacy" className="pl-3 text-ink sm:pl-0" />
            <ThemeSwitch locale={locale} className="-mr-2.5" />
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-[90rem] px-4 pb-24 pt-16 sm:px-8 lg:px-14 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,44rem)] lg:gap-20">
          <div>
            <h1 className="text-4xl font-medium tracking-tight text-ink [overflow-wrap:break-word] sm:text-5xl">{policy.heading ?? policy.title}</h1>
            <p className="mt-6 text-sm text-muted">{policy.updated}</p>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-ink">{policy.intro}</p>
            {policy.sections.map((section, i) => (
              <section key={i} className="mt-12 border-t border-line pt-8">
                <h2 className="text-xl font-normal text-ink">{section.heading}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-mark">
                  {section.body.map((paragraph, j) => (
                    <p key={j}>{rich(paragraph)}</p>
                  ))}
                </div>
              </section>
            ))}
            <Link
              href={path("home", locale)}
              className="mt-16 inline-flex min-h-11 items-center gap-3 text-sm uppercase tracking-label text-muted transition-colors hover:text-ink"
            >
              {t.privacyBack}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} route="privacy" />
    </div>
  );
}
