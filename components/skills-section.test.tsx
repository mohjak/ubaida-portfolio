import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { SkillGroup } from "@/content/profile";
import { SkillsSection } from "./skills-section";

const groups: SkillGroup[] = [
  { name: "Languages", items: ["TypeScript", "Go"] },
  { name: "Tools", items: ["Docker"] },
  { name: "Cloud", items: ["AWS", "GCP", "Vercel"] },
];

describe("SkillsSection", () => {
  it("renders every skill group as a heading followed by its tags", () => {
    render(<SkillsSection groups={groups} />);
    const region = screen.getByRole("region", { name: "Skills" });
    expect(region).toHaveAttribute("id", "skills");

    const headings = within(region).getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual(["Languages", "Tools", "Cloud"]);

    for (const group of groups) {
      const tags = within(region).getByRole("list", { name: group.name });
      expect(tags.tagName).toBe("UL");
      expect(
        within(tags)
          .getAllByRole("listitem")
          .map((li) => li.textContent),
      ).toEqual(group.items);
    }
  });
});
