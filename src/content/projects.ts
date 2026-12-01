import type { Locale } from "@/lib/i18n";

/**
 * A screenshot with its own dark margin, so the soft edge (.blend) only fades
 * that margin, never the content. Slides of one project share one size.
 */
export type ProjectImage = { src: string; width: number; height: number; alt: Record<Locale, string> };

/**
 * The project list. Adding a project means adding one entry here.
 * Text is per locale; facts (links, platforms, stack) are shared.
 */
export type Project = {
  slug: string;
  name: string;
  /** Light monochrome wordmark PNG (tight crop), sized by height only. */
  wordmark: { src: string; width: number; height: number };
  /** One screenshot for the whole project (used when no part has its own). */
  image?: ProjectImage;
  /** Short tagline; a line break ("\n") starts a new line. */
  summary: Record<Locale, string>;
  description: Record<Locale, string>;
  stack: string[];
  platforms?: string[];
  /**
   * Sub-products shown with their own wordmark. When they carry images, the
   * project sheet shows them as a slideshow and the list selects the slide.
   */
  parts?: { name: string; wordmark: string; label: Record<Locale, string>; image?: ProjectImage }[];
  /** The part whose slide shows first. */
  firstPart?: string;
  links: { label: Record<Locale, string>; href: string; primary?: boolean }[];
};

export const projects: Project[] = [
  {
    slug: "quantsuite",
    name: "QuantSuite",
    wordmark: { src: "/brand/wordmarks/QuantSuite.png", width: 1280, height: 173 },
    summary: {
      en: "One Desktop Application\nAll of the Tools You Need",
      de: "Eine Desktop-Applikation\nAlle Tools, die Sie brauchen",
    },
    description: {
      en: "Notes, markets, AI agents and code in one window, with signed updates, on Windows, macOS and Linux.",
      de: "Notizen, Märkte, KI-Agenten und Code in einem Fenster, mit signierten Updates, unter Windows, macOS und Linux.",
    },
    stack: ["Tauri 2", "Rust", "Nuxt", "Vue", "TypeScript", "Python"],
    platforms: ["Windows", "macOS", "Linux"],
    parts: [
      {
        name: "QuantZen",
        wordmark: "/brand/wordmarks/QuantZen.png",
        label: { en: "Notes, flows and finances", de: "Notizen, Flow und Finanzen" },
        image: {
          src: "/images/quantsuite-zen.png",
          width: 2722,
          height: 1510,
          alt: {
            en: "QuantZen with QuantNotes in the middle, the QuantFlow calendar on the left and the QuantFinance budget on the right",
            de: "QuantZen mit QuantNotes in der Mitte, dem QuantFlow-Kalender links und dem QuantFinance-Budget rechts",
          },
        },
      },
      {
        name: "QuantView",
        wordmark: "/brand/wordmarks/QuantView.png",
        label: { en: "Terminal, scripts and Algo", de: "Terminal, Skripte und Algo" },
        image: {
          src: "/images/quantsuite-view.png",
          width: 2722,
          height: 1510,
          alt: {
            en: "QuantView with the QuantTerminal chart in the middle, the QuantScript editor on the left and a QuantAlgo backtest on the right",
            de: "QuantView mit dem QuantTerminal-Chart in der Mitte, dem QuantScript-Editor links und einem QuantAlgo-Backtest rechts",
          },
        },
      },
      {
        name: "QuantAgent",
        wordmark: "/brand/wordmarks/QuantAgent.png",
        label: { en: "Pilot, MCP and AI-Memory", de: "Pilot, MCP & KI-Gedächtnis" },
        image: {
          src: "/images/quantsuite-agent.png",
          width: 2722,
          height: 1510,
          alt: {
            en: "QuantAgent with QuantPilot in the middle, the QuantMCP board on the left and the QuantMemory map on the right",
            de: "QuantAgent mit QuantPilot in der Mitte, dem QuantMCP-Board links und der QuantMemory-Karte rechts",
          },
        },
      },
      {
        name: "QuantSpace",
        wordmark: "/brand/wordmarks/QuantSpace.png",
        label: { en: "Code, canvas and consoles", de: "Code, Canvas und Konsole" },
        image: {
          src: "/images/quantsuite-space.png",
          width: 2722,
          height: 1510,
          alt: {
            en: "QuantSpace with the QuantCode editor in the middle, QuantConsole terminals on the left and the QuantCanvas board on the right",
            de: "QuantSpace mit dem QuantCode-Editor in der Mitte, QuantConsole-Terminals links und der QuantCanvas-Fläche rechts",
          },
        },
      },
    ],
    firstPart: "QuantAgent",
    links: [
      {
        label: { en: "GitHub", de: "GitHub" },
        href: "https://github.com/QuantableX/QuantSuite",
        primary: true,
      },
      {
        label: { en: "Download", de: "Download" },
        href: "https://github.com/QuantableX/QuantSuite/releases/latest",
      },
    ],
  },
];
