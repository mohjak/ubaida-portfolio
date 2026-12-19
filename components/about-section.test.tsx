import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutSection } from "./about-section";

describe("AboutSection", () => {
  it("renders each bio paragraph, in order, in the #about region", () => {
    render(
      <AboutSection about={{ paragraphs: ["First test paragraph.", "Second test paragraph."] }} />,
    );
    const region = screen.getByRole("region", { name: "About" });

    expect(region).toHaveAttribute("id", "about");
    expect(
      within(region)
        .getAllByText(/test paragraph/)
        .map((p) => p.textContent),
    ).toEqual(["First test paragraph.", "Second test paragraph."]);
  });
});
