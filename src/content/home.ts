import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

/** Copy for the start page. The stage words are the brand line and stay English. */
export const stages = ["Design", "Develop", "Deploy"] as const;
export type Stage = (typeof stages)[number];

type HomeCopy = {
  intro: string;
  stageLines: Record<Stage, string>;
  seeWork: string;
  sections: string;
  project: { stack: string; platforms: string; parts: string; previous: string; next: string; pause: string; play: string };
  about: { heading: string; body: string[]; toolsLabel: string; tools: Record<Stage, string[]> };
  contact: { body: string; github: string; linkedin: string };
};

export const home: Record<Locale, HomeCopy> = {
  en: {
    intro: "QuantableX builds software from the first sketch to the signed release.",
    stageLines: {
      Design: "UI/UX design, branding and design systems",
      Develop: "Full-stack development, from frontend to backend",
      Deploy: "CI/CD, automated tests and signed releases",
    },
    seeWork: "See the work",
    sections: "Sections",
    project: { stack: "Stack", platforms: "Platforms", parts: "Selected apps", previous: "Previous app", next: "Next app", pause: "Pause slideshow", play: "Play slideshow" },
    about: {
      heading: "About\nQuantableX",
      body: [
        `QuantableX is the label of ${site.owner.name}, designer and developer based in Germany.`,
        "Every product here goes through all three stages: the interface and its wordmarks are designed, the code is written, and the release is built, signed and shipped.",
      ],
      toolsLabel: "Tools by stage",
      tools: {
        Design: ["UI/UX design", "Design systems", "Branding and logos", "Interfaces for web and desktop", "Motion and interaction design"],
        Develop: ["Full-stack development", "Web frontends", "Servers and databases", "Cross-platform desktop apps", "APIs and integrations"],
        Deploy: ["CI/CD pipelines", "Automated testing", "Release management", "Signed releases and auto-updates", "Cross-platform installers"],
      },
    },
    contact: {
      body: "Explore QuantableX on social media.",
      github: "github.com/QuantableX",
      linkedin: site.owner.name,
    },
  },
  de: {
    intro: "QuantableX baut Software vom ersten Entwurf bis zum signierten Release.",
    stageLines: {
      Design: "UI/UX-Design, Branding und Designsysteme",
      Develop: "Full-Stack-Entwicklung, vom Frontend zum Backend",
      Deploy: "CI/CD, automatische Tests und signierte Releases",
    },
    seeWork: "Zu den Projekten",
    sections: "Abschnitte",
    project: { stack: "Stack", platforms: "Plattformen", parts: "Ausgewählte Apps", previous: "Vorherige App", next: "Nächste App", pause: "Slideshow anhalten", play: "Slideshow abspielen" },
    about: {
      heading: "Über\nQuantableX",
      body: [
        `QuantableX ist das Label von ${site.owner.name}, Designer und Entwickler aus Deutschland.`,
        "Jedes Produkt durchläuft alle drei Stufen: Oberfläche und Wortmarken werden gestaltet, der Code geschrieben und das Release gebaut, signiert und ausgeliefert.",
      ],
      toolsLabel: "Werkzeuge je Stufe",
      tools: {
        Design: ["UI/UX-Design", "Designsysteme", "Marken und Logos", "Web- und Desktop-Oberflächen", "Motion- und Interaction-Design"],
        Develop: ["Full-Stack-Entwicklung", "Web-Frontends", "Server und Datenbanken", "Desktop-Apps für alle Systeme", "APIs und Integration"],
        Deploy: ["CI/CD-Pipelines", "Automatische Tests", "Release-Management", "Signierte Releases und Auto-Updates", "Setups für alle Systeme"],
      },
    },
    contact: {
      body: "Entdecken Sie QuantableX auf Social Media.",
      github: "github.com/QuantableX",
      linkedin: site.owner.name,
    },
  },
};
