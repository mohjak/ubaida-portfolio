"use client";

import { useSyncExternalStore } from "react";
import { getTheme, chooseTheme } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** The theme isn't known on the server; the inline head script sets it before paint. */
const getServerSnapshot = () => null;

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerSnapshot);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-pressed={theme === null ? undefined : isDark}
      className="rounded-md border border-zinc-300 px-2.5 py-1 text-sm text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:focus-visible:outline-zinc-100"
      onClick={() => chooseTheme(getTheme() === "dark" ? "light" : "dark")}
    >
      <span aria-hidden="true">{isDark ? "☾ " : "☀ "}</span>
      Dark theme
    </button>
  );
}
