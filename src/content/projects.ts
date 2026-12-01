import type { Locale } from "@/lib/i18n";

/**
 * The project list. Adding a project means adding one entry here.
 * Text is per locale; facts (links, platforms, stack) are shared.
 */
export type Project = {
  slug: string;
  name: string;
  /** Light monochrome wordmark PNG (tight crop), sized by height only. */
  wordmark: { src: string; width: number; height: number };
  image?: { src: string; width: number; height: number; alt: Record<Locale, string> };
  summary: Record<Locale, string>;
  description: Record<Locale, string>;
  stack: string[];
  platforms?: string[];
  /** Sub-products shown with their own wordmark. */
  parts?: { name: string; wordmark: string; label: Record<Locale, string> }[];
  links: { label: Record<Locale, string>; href: string; primary?: boolean }[];
};

export const projects: Project[] = [
  {
    slug: "quantsuite",
    name: "QuantSuite",
    wordmark: { src: "/brand/wordmarks/QuantSuite.png", width: 1280, height: 173 },
    image: {
      // The README hero image, extended with its own dark background so the
      // soft edge (.blend) only fades that margin, never the content.
      src: "/images/quantsuite-hero-wide.png",
      width: 2722,
      height: 1646,
      alt: {
        en: "QuantSuite with QuantPilot in the middle, the QuantMCP board on the left and the QuantMemory map on the right",
        de: "QuantSuite mit QuantPilot in der Mitte, dem QuantMCP-Board links und der QuantMemory-Karte rechts",
      },
    },
    summary: {
      en: "One desktop application for the Quant apps: one install, one tray icon and one update channel.",
      de: "Eine Desktop-Anwendung für die Quant-Apps: eine Installation, ein Tray-Icon und ein Update-Kanal.",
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
        label: { en: "Notes, flow and finance", de: "Notizen, Flow und Finanzen" },
      },
      {
        name: "QuantView",
        wordmark: "/brand/wordmarks/QuantView.png",
        label: { en: "Terminal, scripts and algo trading", de: "Terminal, Skripte und Algo-Trading" },
      },
      {
        name: "QuantAgent",
        wordmark: "/brand/wordmarks/QuantAgent.png",
        label: { en: "Pilot, MCP and memory for AI agents", de: "Pilot, MCP und Gedächtnis für KI-Agenten" },
      },
      {
        name: "QuantSpace",
        wordmark: "/brand/wordmarks/QuantSpace.png",
        label: { en: "Code, canvas and console", de: "Code, Canvas und Konsole" },
      },
    ],
    links: [
      {
        label: { en: "Source on GitHub", de: "Quellcode auf GitHub" },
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
