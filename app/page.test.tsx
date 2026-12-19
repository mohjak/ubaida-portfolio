import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import Page from "./page";

describe("Home page", () => {
  it("renders the Projects section from Profile content inside main", () => {
    render(<Page />);
    const projects = within(screen.getByRole("main")).getByRole("region", { name: "Projects" });
    expect(within(projects).getAllByRole("article")).toHaveLength(profile.projects.length);
  });
});
