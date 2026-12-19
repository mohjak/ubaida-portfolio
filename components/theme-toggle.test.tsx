import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ThemeToggle } from "./theme-toggle";

const html = document.documentElement;

beforeEach(() => {
  html.classList.remove("dark");
  localStorage.clear();
});

afterEach(() => {
  html.classList.remove("dark");
  localStorage.clear();
});

describe("ThemeToggle", () => {
  it("switches the page from light to dark and back", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);
    const toggle = screen.getByRole("button", { name: "Dark theme" });

    await user.click(toggle);
    expect(html).toHaveClass("dark");

    await user.click(toggle);
    expect(html).not.toHaveClass("dark");
  });

  it("remembers the chosen theme in localStorage", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);
    const toggle = screen.getByRole("button", { name: "Dark theme" });

    await user.click(toggle);
    expect(localStorage.getItem("theme")).toBe("dark");

    await user.click(toggle);
    expect(localStorage.getItem("theme")).toBe("light");
  });

  it("reflects a dark theme already applied on load and switches it off", async () => {
    html.classList.add("dark");
    const user = userEvent.setup();
    render(<ThemeToggle />);
    const toggle = screen.getByRole("button", { name: "Dark theme" });
    expect(toggle).toHaveAttribute("aria-pressed", "true");

    await user.click(toggle);
    expect(html).not.toHaveClass("dark");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(localStorage.getItem("theme")).toBe("light");
  });

  it("can be operated from the keyboard", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.tab();
    expect(screen.getByRole("button", { name: "Dark theme" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(html).toHaveClass("dark");
    await user.keyboard(" ");
    expect(html).not.toHaveClass("dark");
  });
});
