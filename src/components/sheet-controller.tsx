"use client";

import { useEffect, useRef, useState } from "react";

export type PagerItem = { id: string; label: string };

/** Where whole-sheet paging applies: the sheets are exactly one screen there. */
const PAGING_QUERY = "(min-width: 64rem) and (min-height: 40rem)";
/** A new wheel gesture starts after this much quiet (trackpads keep firing). */
const GESTURE_GAP_MS = 180;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Turns the start page into pages:
 * - one wheel step, arrow key, Page Up/Down or Space moves exactly one sheet,
 *   in one smooth scroll (the CSS page turn is driven by that scroll);
 * - anchor links to a sheet and keyboard focus land on whole sheets;
 * - tracks the current sheet for the pager and the header's background.
 * Without JavaScript, or below desktop size, the page scrolls normally
 * (CSS snapping is the fallback on desktop).
 */
export function SheetController({ items, label }: { items: PagerItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const index = useRef(0);
  const animating = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const sheets = () => Array.from(document.querySelectorAll<HTMLElement>(".sheet"));
    const media = window.matchMedia(PAGING_QUERY);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const markActive = (i: number) => {
      const sheet = sheets()[i];
      if (!sheet) return;
      index.current = i;
      setActive(sheet.id);
      root.dataset.sheetTone = sheet.dataset.tone ?? "ground";
    };

    const nearest = () => {
      const list = sheets();
      let best = 0;
      list.forEach((sheet, i) => {
        if (Math.abs(sheet.offsetTop - window.scrollY) < Math.abs(list[best].offsetTop - window.scrollY)) best = i;
      });
      return best;
    };

    let frame = 0;
    const goTo = (i: number) => {
      const list = sheets();
      const target = Math.max(0, Math.min(list.length - 1, i));
      const from = window.scrollY;
      const to = list[target].offsetTop;
      markActive(target);
      if (Math.abs(to - from) < 2) return;
      cancelAnimationFrame(frame);
      animating.current = true;
      const duration = reduced.matches ? 450 : 750;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        window.scrollTo(0, from + (to - from) * easeInOutCubic(t));
        if (t < 1) frame = requestAnimationFrame(step);
        else animating.current = false;
      };
      frame = requestAnimationFrame(step);
    };

    // Wheel: one gesture, one sheet.
    let lastWheel = 0;
    let gestureUsed = false;
    const onWheel = (event: WheelEvent) => {
      if (!media.matches || event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
      event.preventDefault();
      const now = performance.now();
      const quiet = now - lastWheel > GESTURE_GAP_MS;
      lastWheel = now;
      if (quiet) gestureUsed = false;
      if (gestureUsed || animating.current || Math.abs(event.deltaY) < 2) return;
      gestureUsed = true;
      goTo(index.current + (event.deltaY > 0 ? 1 : -1));
    };

    const onKey = (event: KeyboardEvent) => {
      if (!media.matches || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const moves: Record<string, number | "first" | "last"> = {
        ArrowDown: 1,
        PageDown: 1,
        ArrowUp: -1,
        PageUp: -1,
        Home: "first",
        End: "last",
      };
      let move = moves[event.key];
      if (event.key === " " && !target?.closest("button, a, summary")) move = event.shiftKey ? -1 : 1;
      if (move === undefined) return;
      event.preventDefault();
      if (animating.current) return;
      if (move === "first") goTo(0);
      else if (move === "last") goTo(sheets().length - 1);
      else goTo(index.current + move);
    };

    // In-page links (#about, the pager, the scroll cue) turn to their sheet.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href^='#']");
      if (!link || !media.matches) return;
      const i = sheets().findIndex((sheet) => `#${sheet.id}` === link.getAttribute("href"));
      if (i < 0) return;
      event.preventDefault();
      goTo(i);
    };

    // Keyboard focus moving into another sheet brings that whole sheet in.
    const onFocus = (event: FocusEvent) => {
      if (!media.matches || animating.current) return;
      const sheet = (event.target as HTMLElement | null)?.closest<HTMLElement>(".sheet");
      const i = sheet ? sheets().indexOf(sheet) : -1;
      if (i >= 0 && i !== index.current) goTo(i);
    };

    const onScroll = () => {
      if (!animating.current) markActive(nearest());
    };

    const onResize = () => {
      if (media.matches && !animating.current) window.scrollTo(0, sheets()[index.current]?.offsetTop ?? 0);
    };

    const applyMode = () => {
      if (media.matches) root.dataset.paging = "on";
      else delete root.dataset.paging;
    };

    applyMode();
    markActive(nearest());
    media.addEventListener("change", applyMode);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", applyMode);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      delete root.dataset.paging;
      delete root.dataset.sheetTone;
    };
  }, []);

  return (
    <nav aria-label={label} className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <ol className="flex flex-col items-end gap-1">
        {items.map((item) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? "true" : undefined}
                className="group flex min-h-8 items-center gap-3 py-1 pl-4"
              >
                <span className="pager-flag-wrap">
                  <span className="pager-flag">{item.label}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-2 -skew-x-20 transition-[width,background-color] duration-300 ease-out-expo ${
                    current ? "w-8 bg-ink" : "w-4 bg-mark/45 group-hover:bg-ink"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
