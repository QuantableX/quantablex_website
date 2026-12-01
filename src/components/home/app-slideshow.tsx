"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";
import { home } from "@/content/home";
import type { Project } from "@/content/projects";
import type { Locale } from "@/lib/i18n";
import { ChevronLeft, ChevronRight, Pause, Play } from "@/components/icons";
import { SameSize } from "@/components/same-size";
import { Wordmark } from "@/components/wordmark";

type Part = NonNullable<Project["parts"]>[number];

/** Distance (px) a horizontal swipe must travel before it changes the slide. */
const SWIPE = 48;
/** How long each slide stays while the slideshow plays on its own. */
const ROTATE_MS = 10_000;

/**
 * The parts of a project as a slideshow: one screenshot per part, stacked in
 * one grid cell and cross-faded, so the frame never changes size. The parts
 * list below is the tab list that picks the slide; arrows step through it and
 * a swipe on the image does the same on touch screens. The ARIA follows the
 * tabbed carousel pattern.
 *
 * It plays on its own: every 10 seconds the next slide, while the slideshow
 * is on screen. A choice by hand restarts the 10 seconds. The pause button
 * stops it for good (WCAG 2.2.2), and keyboard focus inside holds it, so a
 * keyboard user is never moved on. Reduced motion keeps the rotation: its
 * cross-fade already is the reduced-motion form. While it plays, the hairline
 * above the list fills over the 10 seconds; the bar mounts with the timer, so
 * both always start together.
 */
export function AppSlideshow({ project, locale }: { project: Project; locale: Locale }) {
  const t = home[locale].project;
  const parts = (project.parts ?? []).filter((part): part is Part & { image: NonNullable<Part["image"]> } => !!part.image);
  const count = parts.length;
  const [index, setIndex] = useState(() => Math.max(0, parts.findIndex((part) => part.name === project.firstPart)));
  const id = useId();
  const panelId = `${id}-panel`;
  const tabId = (i: number) => `${id}-tab-${i}`;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const root = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const [held, setHeld] = useState(false);

  // Rotate only while at least half of the slideshow is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // One timer per slide: any change of slide, by hand or by the timer, starts the next 10 seconds.
  const running = playing && onScreen && !held && count > 1;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [index, running, count]);

  // Keyboard focus (focus-visible) holds the rotation; a mouse click does not.
  const onFocusIn = (event: FocusEvent<HTMLElement>) => setHeld(event.target.matches(":focus-visible"));
  const onFocusOut = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
  };

  const show = (next: number, focus = false) => {
    const target = (next + count) % count;
    setIndex(target);
    if (focus) tabs.current[target]?.focus();
  };

  // Arrows move along the list (reading order), Home and End jump to its ends.
  // The sheet controller pages on Home/End, so those keys stop here.
  const onTabKey = (event: KeyboardEvent<HTMLUListElement>) => {
    const step: Record<string, number | "first" | "last"> = { ArrowRight: 1, ArrowLeft: -1, Home: "first", End: "last" };
    const move = step[event.key];
    if (move === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    if (move === "first") show(0, true);
    else if (move === "last") show(count - 1, true);
    else show(index + move, true);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    swipe.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  };

  if (!count) return null;
  const current = parts[index];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label={`${project.name}: ${t.parts}`}
      onFocus={onFocusIn}
      onBlur={onFocusOut}
    >
      <figure className="project-frame relative">
        {/* The screenshots have no frame: their dark background fades into
            the page on every side (.blend). Each image carries extra dark
            margin of its own, so only that margin fades, never the content. */}
        <div
          id={panelId}
          role="tabpanel"
          aria-roledescription="slide"
          aria-labelledby={tabId(index)}
          className="blend grid touch-pan-y lg:mx-auto lg:w-fit lg:max-w-full"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            swipe.current = null;
          }}
        >
          {parts.map((part, i) => (
            <Image
              key={part.name}
              src={part.image.src}
              alt={part.image.alt[locale]}
              aria-hidden={i === index ? undefined : true}
              width={part.image.width}
              height={part.image.height}
              sizes="(min-width: 1024px) 58vw, 100vw"
              draggable={false}
              className={`slide block h-auto w-full [grid-area:1/1] lg:max-h-[min(62vh,calc(100dvh-21rem))] lg:w-auto lg:max-w-full ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />
          ))}
        </div>
      </figure>

      <div className="mt-8 lg:mt-[clamp(1.25rem,3.5vh,2.25rem)]">
        <div className="flex items-center justify-between gap-4">
          <h3 id={`${id}-label`} className="text-xs uppercase tracking-label text-dim">
            {t.parts}
          </h3>
          <div className="-my-3 -mr-3 flex items-center">
            <button
              type="button"
              aria-controls={panelId}
              aria-label={playing ? t.pause : t.play}
              onClick={() => setPlaying((on) => !on)}
              className="slide-arrow"
            >
              {playing ? <Pause className="size-5" /> : <Play className="size-4" />}
            </button>
            <button type="button" aria-controls={panelId} aria-label={t.previous} onClick={() => show(index - 1)} className="slide-arrow">
              <ChevronLeft className="size-5" />
            </button>
            <span aria-hidden="true" className="w-[3.75rem] text-center text-xs tabular-nums tracking-label text-dim">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button type="button" aria-controls={panelId} aria-label={t.next} onClick={() => show(index + 1)} className="slide-arrow">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
        {/* Screen readers hear which app the arrows or a swipe brought up;
            while it plays on its own, the region is quiet (carousel pattern). */}
        <span className="sr-only" aria-live={playing && !held ? "off" : "polite"}>
          {current.name}
        </span>
        <div className="relative mt-3">
          <ul
            role="tablist"
            aria-labelledby={`${id}-label`}
            onKeyDown={onTabKey}
            className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10"
          >
            {parts.map((part, i) => {
              const active = i === index;
              return (
                <li key={part.name} role="presentation">
                  <button
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={tabId(i)}
                    aria-selected={active}
                    aria-controls={panelId}
                    tabIndex={active ? 0 : -1}
                    onClick={() => show(i)}
                    className={`slide-tab group relative flex w-full items-center justify-between gap-6 border-b py-3.5 text-left lg:py-[clamp(0.625rem,1.6vh,1rem)] ${
                      active ? "border-ink" : "border-line"
                    }`}
                  >
                    <Wordmark
                      src={part.wordmark}
                      name={part.name}
                      className={`h-[1.125rem] transition-opacity duration-300 ${active ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`}
                    />
                    <SameSize
                      locale={locale}
                      className={`text-right text-sm transition-colors duration-300 ${active ? "text-mark" : "text-dim group-hover:text-mark"}`}
                      render={(l) => part.label[l]}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
          {/* The progress bar on the hairline above the list. Mounted with the
              timer (same condition, keyed by slide), so it restarts whenever the
              10 seconds do. Outside the ul, which may only hold its rows. */}
          {running ? (
            <span key={index} aria-hidden="true" className="slide-progress" style={{ animationDuration: `${ROTATE_MS}ms` }} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
