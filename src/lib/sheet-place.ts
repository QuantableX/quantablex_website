/** Where whole-sheet paging applies: the sheets are exactly one screen there. */
export const PAGING_QUERY = "(min-width: 64rem) and (min-height: 40rem)";

/** sessionStorage key: the sheet in view when the page was left (SheetController saves it). */
export const PLACE_KEY = "quantablex-sheet";

/** The sheet's id, and how far into it the page was scrolled where it scrolls freely. */
export type Place = { id: string; offset: number };

/**
 * Runs at the end of <body>, after the sheets are parsed and before the first
 * paint: a reload or back/forward opens on the sheet that was in view, so the
 * hero never flashes first. The browser's own restoration is off
 * (scrollRestoration "manual"); it placed the page by an anchor element that
 * the page turn's transforms had moved, and left it between two sheets.
 * SheetController repeats the same step after hydration as a fallback.
 */
export const placeScript = `try{var n=performance.getEntriesByType("navigation")[0];if(n&&(n.type==="reload"||n.type==="back_forward")){var p=JSON.parse(sessionStorage.getItem("${PLACE_KEY}")||"null"),s=p&&document.getElementById(p.id);if(s&&s.classList.contains("sheet")){history.scrollRestoration="manual";scrollTo(0,s.offsetTop+(matchMedia("${PAGING_QUERY}").matches?0:p.offset))}}}catch(e){}`;
