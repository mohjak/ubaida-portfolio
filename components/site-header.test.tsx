import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("links to each Section's anchor in page order", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: "Sections" });
    const links = within(nav).getAllByRole("link");

    expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
      ["About", "#about"],
      ["Experience", "#experience"],
      ["Projects", "#projects"],
      ["Skills", "#skills"],
      ["Contact", "#contact"],
    ]);
  });

  it("shows the profile name linking back to the top", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: profile.basics.name })).toHaveAttribute("href", "#top");
  });

  it("includes the theme toggle", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("button", { name: "Dark theme" })).toBeInTheDocument();
  });
});
