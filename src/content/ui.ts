import type { Locale } from "@/lib/i18n";

/** Interface strings per locale. Page copy lives next to its data. */
export const ui = {
  en: {
    meta: {
      title: "QuantableX — Design, develop, deploy",
      description:
        "QuantableX designs, develops and deploys its own software. Home of QuantSuite, the desktop suite for the Quant apps.",
    },
    skip: "Skip to content",
    nav: { work: "Work", about: "About", stack: "Stack", contact: "Contact" },
    language: { label: "Language", switchTo: "Deutsch", short: "DE" },
    theme: { toLight: "Switch to light mode", toDark: "Switch to dark mode" },
    footer: { privacy: "Privacy policy", rights: "All rights reserved." },
    external: "opens in a new tab",
    notFound: {
      title: "Page not found",
      body: "This page does not exist, or it moved.",
      home: "Back to the start page",
    },
    privacyBack: "Back to the start page",
  },
  de: {
    meta: {
      title: "QuantableX — Design, Entwicklung, Auslieferung",
      description:
        "QuantableX gestaltet, entwickelt und veröffentlicht eigene Software. Hier zu Hause: QuantSuite, die Desktop-Suite für die Quant-Apps.",
    },
    skip: "Zum Inhalt springen",
    nav: { work: "Projekte", about: "Über", stack: "Stack", contact: "Kontakt" },
    language: { label: "Sprache", switchTo: "English", short: "EN" },
    theme: { toLight: "Zum hellen Modus wechseln", toDark: "Zum dunklen Modus wechseln" },
    footer: { privacy: "Datenschutz", rights: "Alle Rechte vorbehalten." },
    external: "öffnet in neuem Tab",
    notFound: {
      title: "Seite nicht gefunden",
      body: "Diese Seite gibt es nicht, oder sie ist umgezogen.",
      home: "Zur Startseite",
    },
    privacyBack: "Zur Startseite",
  },
} satisfies Record<Locale, unknown>;

export type Ui = (typeof ui)["en"];
