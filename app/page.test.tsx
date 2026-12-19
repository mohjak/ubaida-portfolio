import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import Page from "./page";

describe("Home page", () => {
  it("renders the main landmark", () => {
    render(<Page />);
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("renders the Hero from the Profile content, with the CV link at the profile's CV path", () => {
    render(<Page />);
    const main = screen.getByRole("main");

    expect(
      within(main).getByRole("heading", { level: 1, name: profile.basics.name }),
    ).toBeInTheDocument();
    const hero = within(main).getByRole("region", { name: profile.basics.name });
    expect(within(hero).getByRole("link", { name: "Download CV" })).toHaveAttribute(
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

  it("renders the Contact Section from the Profile content", () => {
    render(<Page />);
    const contact = screen.getByRole("region", { name: "Contact" });
    expect(within(contact).getByText(profile.contact.callToAction)).toBeInTheDocument();
    expect(within(contact).getByRole("link", { name: profile.contact.email })).toHaveAttribute(
      "href",
      `mailto:${profile.contact.email}`,
    );
    expect(within(contact).getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      profile.contact.github,
    );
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

  it("renders the Projects section from Profile content inside main", () => {
    render(<Page />);
    const projects = within(screen.getByRole("main")).getByRole("region", { name: "Projects" });
    expect(within(projects).getAllByRole("article")).toHaveLength(profile.projects.length);
  });

  it("renders the Sections in spec order", () => {
    render(<Page />);
    const main = screen.getByRole("main");
    const names = within(main)
      .getAllByRole("region")
      .map((region) => region.getAttribute("aria-labelledby"))
      .map((id) => (id ? document.getElementById(id)?.textContent : null));
    expect(names).toEqual([
      profile.basics.name,
      "About",
      "Experience",
      "Projects",
      "Skills",
      "Contact",
    ]);
  });
});
