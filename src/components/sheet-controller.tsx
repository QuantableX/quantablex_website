"use client";

import { useEffect, useRef, useState } from "react";
import { PAGING_QUERY, PLACE_KEY, type Place } from "@/lib/sheet-place";

export type PagerItem = { id: string; label: string };

/** A new wheel gesture starts after this much quiet (trackpads keep firing). */
const GESTURE_GAP_MS = 180;
/** Only the document's first controller restores a reload's place; later mounts are client navigations. */
let placeRestored = false;
/** When Back/Forward last moved within the app; a mount right after it is a return to the start page. */
let lastTraversal = -Infinity;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    lastTraversal = performance.now();
  });
}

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

    // Reload and Back return to the sheet that was in view. The browser's own
    // restoration placed the page by an anchor element that the page turn's
    // transforms move, so it landed between two sheets. So the place is saved
    // whenever scrolling settles and when the page is left, and put back:
    // - on reload or Back from another site, by placeScript before the first
    //   paint (and below, as a fallback). The browser's restoration is off
    //   ("manual") for that load only: set when the page is left, handed back
    //   after load, so the privacy page keeps its own restoration;
    // - on Back within the app (from the privacy page), when the start page
    //   mounts again, over whatever the browser restored.
    const savePlace = () => {
      const list = sheets();
      const i = media.matches ? index.current : list.findLastIndex((sheet) => sheet.offsetTop <= window.scrollY + 1);
      const sheet = list[Math.max(0, i)];
      if (!sheet) return;
      const place: Place = { id: sheet.id, offset: media.matches ? 0 : Math.round(window.scrollY - sheet.offsetTop) };
      try {
        sessionStorage.setItem(PLACE_KEY, JSON.stringify(place));
      } catch {
        // Storage blocked: the page opens at the top or the link's sheet.
      }
    };
    const onLeave = () => {
      savePlace();
      history.scrollRestoration = "manual";
    };
    const handBack = () => {
      history.scrollRestoration = "auto";
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) handBack();
    };
    let handBackTimer = 0;
    const onLoad = () => {
      handBackTimer = window.setTimeout(handBack, 0);
    };
    const restorePlace = () => {
      let place: Place | null = null;
      try {
        place = JSON.parse(sessionStorage.getItem(PLACE_KEY) ?? "null") as Place | null;
      } catch {
        place = null;
      }
      const sheet = place ? document.getElementById(place.id) : null;
      if (place && sheet?.classList.contains("sheet")) {
        window.scrollTo(0, sheet.offsetTop + (media.matches ? 0 : place.offset));
      }
    };
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (!placeRestored && (navigation?.type === "reload" || navigation?.type === "back_forward")) {
      history.scrollRestoration = "manual";
      restorePlace();
    } else if (performance.now() - lastTraversal < 2000) {
      restorePlace();
    }
    placeRestored = true;
    let saveTimer = 0;
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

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
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(savePlace, 200);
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
    window.addEventListener("pagehide", onLeave);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", applyMode);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pagehide", onLeave);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("load", onLoad);
      window.clearTimeout(handBackTimer);
      window.clearTimeout(saveTimer);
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
