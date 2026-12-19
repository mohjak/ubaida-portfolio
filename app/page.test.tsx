import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import Page from "./page";

describe("Home page", () => {
  it("renders the main landmark", () => {
    render(<Page />);
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("renders the Contact Section", () => {
    render(<Page />);
    expect(screen.getByRole("region", { name: "Contact" })).toBeInTheDocument();
  });

  it("points every Download CV link at the same profile CV file", () => {
    render(<Page />);
    const cvLinks = screen.getAllByRole("link", { name: /download cv/i });
    expect(cvLinks.length).toBeGreaterThan(0);
    for (const link of cvLinks) {
      expect(link).toHaveAttribute("href", profile.cvPath);
      expect(link).toHaveAttribute("download");
    }
  });
});
