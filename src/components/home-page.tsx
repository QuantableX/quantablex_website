"use client";

import { home } from "@/content/home";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { useLocale } from "@/lib/use-locale";
import { AboutSheet } from "@/components/home/about-sheet";
import { ContactSheet } from "@/components/home/contact-sheet";
import { HeroSheet } from "@/components/home/hero-sheet";
import { ProjectSheet } from "@/components/home/project-sheet";
import { SheetController } from "@/components/sheet-controller";
import { SiteHeader } from "@/components/site-header";

/**
 * The start page is a stack of full-screen sheets: the brand, one sheet per
 * project, about, contact. Each scroll turns to the next sheet (see .sheet in
 * globals.css). Projects come from src/content/projects.ts.
 * A client component so the language can switch live (see LanguageSwitch).
 */
export function HomePage() {
  const locale = useLocale();
  const nav = ui[locale].nav;
  const firstProjectId = projects[0]?.slug ?? "about";
  const pagerItems = [
    { id: "top", label: "QuantableX" },
    ...projects.map((project) => ({ id: project.slug, label: project.name })),
    { id: "about", label: nav.about },
    { id: "contact", label: nav.contact },
  ];
  return (
    <>
      <SiteHeader locale={locale} workId={firstProjectId} />
      <SheetController items={pagerItems} label={home[locale].sections} />
      <main id="main" className="sheets">
        <HeroSheet locale={locale} firstProjectId={firstProjectId} />
        {projects.map((project) => (
          <ProjectSheet key={project.slug} project={project} locale={locale} />
        ))}
        <AboutSheet locale={locale} />
        <ContactSheet locale={locale} />
      </main>
    </>
  );
}
