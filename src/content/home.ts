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
  project: { stack: string; platforms: string; parts: string };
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
    project: { stack: "Stack", platforms: "Platforms", parts: "Selected apps" },
    about: {
      heading: "About QuantableX",
      body: [
        `QuantableX is the label of ${site.owner.name}, your developer based in Germany.`,
        "Every product here goes through all three stages: the interface and its wordmarks are designed, the code is written, and the release is built, signed and shipped.",
      ],
      toolsLabel: "Tools by stage",
      tools: {
        Design: ["UI/UX design", "Design systems", "Branding and logos", "Web and desktop interfaces", "Motion and interaction design"],
        Develop: ["Full-stack development", "Frontend development", "Backend development", "Cross-platform desktop apps", "APIs and integrations"],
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
      Develop: "Full-Stack-Entwicklung, vom Frontend bis zum Backend",
      Deploy: "CI/CD, automatisierte Tests und signierte Releases",
    },
    seeWork: "Zu den Projekten",
    sections: "Abschnitte",
    project: { stack: "Stack", platforms: "Plattformen", parts: "Ausgewählte Apps" },
    about: {
      heading: "Über QuantableX",
      body: [
        `QuantableX ist das Label von ${site.owner.name}, Ihr Entwickler aus Deutschland.`,
        "Jedes Produkt hier durchläuft alle drei Stufen: Oberfläche und Wortmarken werden gestaltet, der Code wird geschrieben, und das Release wird gebaut, signiert und ausgeliefert.",
      ],
      toolsLabel: "Werkzeuge je Stufe",
      tools: {
        Design: ["UI/UX-Design", "Designsysteme", "Branding und Logos", "Web- und Desktop-Oberflächen", "Motion- und Interaction-Design"],
        Develop: ["Full-Stack-Entwicklung", "Frontend-Entwicklung", "Backend-Entwicklung", "Plattformübergreifende Desktop-Apps", "APIs und Integrationen"],
        Deploy: ["CI/CD-Pipelines", "Automatisierte Tests", "Release-Management", "Signierte Releases und Auto-Updates", "Plattformübergreifende Installer"],
      },
    },
    contact: {
      body: "Entdecken Sie QuantableX auf den sozialen Medien.",
      github: "github.com/QuantableX",
      linkedin: site.owner.name,
    },
  },
};
