import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import Page from "./page";

describe("Home page", () => {
  it("renders the Sections inside the main landmark", () => {
    render(<Page />);
    const main = screen.getByRole("main");
    expect(within(main).getByRole("region", { name: "Experience" })).toBeInTheDocument();
    expect(within(main).getByRole("region", { name: "Skills" })).toBeInTheDocument();
  });

  it("renders Experience and Skills from the Profile content", () => {
    render(<Page />);
    const experience = screen.getByRole("region", { name: "Experience" });
    for (const role of profile.experience) {
      expect(experience).toHaveTextContent(role.company);
    }
    const skills = screen.getByRole("region", { name: "Skills" });
    for (const group of profile.skills) {
      expect(within(skills).getByRole("heading", { name: group.name })).toBeInTheDocument();
    }
  });
});
