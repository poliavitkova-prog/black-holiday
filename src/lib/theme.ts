// Light and dark mode. The colours themselves are in app/globals.css.

export type Theme = "light" | "dark";

/** Only the word "light" or "dark" is saved here, and only once the visitor uses the toggle. */
const STORAGE_KEY = "black-holiday:theme";

/** Colours the browser's own bar on phones. Same as --color-bg in globals.css. */
const BAR_COLORS: Record<Theme, string> = { light: "#3b434f", dark: "#0f172a" };

/**
 * Runs in the <head>, before the page is first drawn: dark, unless the visitor chose light
 * before. It's plain text because it has to run before any other code has loaded.
 * It creates the theme-color tag itself, so Next.js never sets it back on a new page.
 */
export const themeScript = `(function(){
var t="dark";try{if(localStorage.getItem("${STORAGE_KEY}")==="light")t="light"}catch(e){}
var r=document.documentElement;r.dataset.theme=t;
var m=document.createElement("meta");m.name="theme-color";m.content=${JSON.stringify(BAR_COLORS)}[t];document.head.appendChild(m);
})()`;

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function showTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR_COLORS[theme]);
}

export function saveTheme(theme: Theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage is blocked: the choice still works until the page is reloaded.
  }
}
