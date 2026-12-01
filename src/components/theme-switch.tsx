"use client";

import { useSyncExternalStore } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { THEME_KEY, type Theme } from "@/lib/theme";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Dark/light switch. The choice is kept in localStorage on this device only. */
export function ThemeSwitch({ locale, className = "" }: { locale: Locale; className?: string }) {
  // The theme lives on <html data-theme>; the head script may set it before
  // React runs, so read it from there instead of keeping a second copy.
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);

  const t = ui[locale].theme;
  const next: Theme = theme === "light" ? "dark" : "light";

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={next === "light" ? t.toLight : t.toDark}
      title={next === "light" ? t.toLight : t.toDark}
      className={`inline-flex size-11 items-center justify-center text-muted transition-colors hover:text-ink ${className}`}
    >
      {/* Both icons are drawn; CSS shows the one for the current theme. */}
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" className="theme-icon-moon">
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" aria-hidden="true" className="theme-icon-sun">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
      </svg>
    </button>
  );
}
