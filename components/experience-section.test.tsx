import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Role } from "@/content/profile";
import { ExperienceSection } from "./experience-section";

const roles: Role[] = [
  {
    company: "Initech",
    title: "Senior Engineer",
    start: "2023-03",
    end: "present",
    highlights: ["Shipped the new checkout", "Mentored two juniors"],
  },
  {
    company: "Globex",
    title: "Developer",
    start: "2020-11",
    end: "2023-02",
    highlights: ["Built the billing service"],
  },
];

function timeline() {
  const region = screen.getByRole("region", { name: "Experience" });
  return within(region).getAllByRole("list")[0];
}

/** The timeline's own items (not the nested highlight bullets). */
function renderedRoles() {
  return within(timeline())
    .getAllByRole("listitem")
    .filter((item) => item.parentElement === timeline());
}

describe("ExperienceSection", () => {
  it("renders each role as an item of an ordered timeline, most recent first", () => {
    render(<ExperienceSection roles={[...roles].reverse()} />);
    const region = screen.getByRole("region", { name: "Experience" });
    expect(region).toHaveAttribute("id", "experience");
    expect(timeline().tagName).toBe("OL");
    const items = renderedRoles();
    expect(items).toHaveLength(2);
    expect(within(items[0]).getByRole("heading", { level: 3 })).toHaveTextContent(
      "Senior Engineer",
    );
    expect(items[0]).toHaveTextContent("Initech");
    expect(within(items[1]).getByRole("heading", { level: 3 })).toHaveTextContent("Developer");
    expect(items[1]).toHaveTextContent("Globex");
  });

  it("shows each role's date range, with Present for the current role", () => {
    render(<ExperienceSection roles={roles} />);
    const [current, past] = renderedRoles();
    expect(current).toHaveTextContent("Mar 2023 – Present");
    expect(past).toHaveTextContent("Nov 2020 – Feb 2023");
    const [start, end] = within(past).getAllByRole("time");
    expect(start).toHaveAttribute("datetime", "2020-11");
    expect(end).toHaveAttribute("datetime", "2023-02");
  });

  it("lists each role's impact highlights as bullets", () => {
    render(<ExperienceSection roles={roles} />);
    const [current] = renderedRoles();
    const bullets = within(current).getByRole("list");
    expect(bullets.tagName).toBe("UL");
    expect(
      within(bullets)
        .getAllByRole("listitem")
        .map((li) => li.textContent),
    ).toEqual(["Shipped the new checkout", "Mentored two juniors"]);
  });
});
