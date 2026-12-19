export type Theme = "light" | "dark";

/** Class on `<html>` that switches Tailwind `dark:` variants on. */
export const DARK_CLASS = "dark";

/** `localStorage` key holding the visitor's explicit choice. Absent = follow the system. */
export const THEME_STORAGE_KEY = "theme";

export function getTheme(): Theme {
  return document.documentElement.classList.contains(DARK_CLASS) ? "dark" : "light";
}

/** Applies a theme the visitor chose and remembers it for later visits. */
export function chooseTheme(theme: Theme): void {
  document.documentElement.classList.toggle(DARK_CLASS, theme === "dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (privacy mode); the choice then lasts for this page only.
  }
}

/**
 * Inline `<head>` script: applies the stored choice, else the system preference,
 * before first paint so the wrong theme never flashes. Must stay self-contained ES5.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle(${JSON.stringify(DARK_CLASS)},d)}catch(e){}})()`;
