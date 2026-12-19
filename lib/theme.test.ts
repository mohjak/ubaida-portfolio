import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { themeInitScript } from "./theme";

const html = document.documentElement;

/** jsdom has no matchMedia; stand in for the browser's `prefers-color-scheme` answer. */
function systemPrefers(scheme: "light" | "dark") {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(prefers-color-scheme: dark)" && scheme === "dark",
    media: query,
  }));
}

/** Runs the inline `<head>` script the way the browser does on page load. */
function loadPage() {
  new Function(themeInitScript)();
}

beforeEach(() => {
  html.classList.remove("dark");
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  html.classList.remove("dark");
  localStorage.clear();
});

describe("theme on page load", () => {
  it("uses a stored dark choice even when the system prefers light", () => {
    systemPrefers("light");
    localStorage.setItem("theme", "dark");
    loadPage();
    expect(html).toHaveClass("dark");
  });

  it("uses a stored light choice even when the system prefers dark", () => {
    systemPrefers("dark");
    localStorage.setItem("theme", "light");
    loadPage();
    expect(html).not.toHaveClass("dark");
  });

  it("follows the system preference when nothing is stored", () => {
    systemPrefers("dark");
    loadPage();
    expect(html).toHaveClass("dark");
  });

  it("ignores an unrecognised stored value and follows the system", () => {
    systemPrefers("light");
    localStorage.setItem("theme", "purple");
    loadPage();
    expect(html).not.toHaveClass("dark");
  });
});
