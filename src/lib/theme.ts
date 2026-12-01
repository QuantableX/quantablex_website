export type Theme = "dark" | "light";

export const THEME_KEY = "quantablex-theme";

/**
 * Runs in <head> before the first paint, so a stored light choice never
 * flashes dark. Dark is the default (the brand's own ground).
 */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;
