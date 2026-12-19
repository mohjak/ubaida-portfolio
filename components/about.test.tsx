import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "./about";

describe("About", () => {
  it("renders each bio paragraph, in order, in the #about region", () => {
    render(<About about={{ paragraphs: ["First test paragraph.", "Second test paragraph."] }} />);
    const region = screen.getByRole("region", { name: "About" });

    expect(region).toHaveAttribute("id", "about");
    expect(
      within(region)
        .getAllByText(/test paragraph/)
        .map((p) => p.textContent),
    ).toEqual(["First test paragraph.", "Second test paragraph."]);
  });
});
