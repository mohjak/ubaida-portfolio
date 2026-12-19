import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import Page from "./page";

describe("Home page", () => {
  it("renders the Hero from the Profile content, with the CV link at the profile's CV path", () => {
    render(<Page />);
    const main = screen.getByRole("main");

    expect(
      within(main).getByRole("heading", { level: 1, name: profile.basics.name }),
    ).toBeInTheDocument();
    expect(within(main).getByRole("link", { name: "Download CV" })).toHaveAttribute(
      "href",
      profile.cvPath,
    );
  });

  it("renders the About Section from the Profile content", () => {
    render(<Page />);
    const about = screen.getByRole("region", { name: "About" });

    for (const paragraph of profile.about.paragraphs) {
      expect(within(about).getByText(paragraph)).toBeInTheDocument();
    }
  });
});
