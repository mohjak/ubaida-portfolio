import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Project } from "@/content/profile";
import { ProjectsSection } from "./projects-section";

const both: Project = {
  name: "TaskFlow",
  description: "A keyboard-first task manager.",
  tech: ["TypeScript", "Next.js"],
  links: { repo: "https://github.com/example/taskflow", demo: "https://taskflow.example.com" },
  screenshot: { src: "/taskflow.png", alt: "TaskFlow board view" },
};

const repoOnly: Project = {
  name: "Budgetly",
  description: "A personal finance tracker.",
  tech: ["React"],
  links: { repo: "https://github.com/example/budgetly" },
  screenshot: { src: "/budgetly.png", alt: "Budgetly dashboard" },
};

const demoOnly: Project = {
  name: "Snippet Vault",
  description: "Save and search code snippets.",
  tech: ["Go"],
  links: { demo: "https://snippets.example.com" },
  screenshot: { src: "/snippets.png", alt: "Snippet Vault search" },
};

function card(name: string) {
  return screen.getByRole("article", { name });
}

describe("ProjectsSection", () => {
  it("renders every project as a card with screenshot, description and tech tags", () => {
    render(<ProjectsSection projects={[both, repoOnly, demoOnly]} />);

    const region = screen.getByRole("region", { name: "Projects" });
    expect(region).toHaveAttribute("id", "projects");
    expect(within(region).getAllByRole("article")).toHaveLength(3);

    const taskflow = card("TaskFlow");
    expect(within(taskflow).getByRole("img", { name: "TaskFlow board view" })).toHaveAttribute(
      "src",
      "/taskflow.png",
    );
    expect(taskflow).toHaveTextContent("A keyboard-first task manager.");
    const tags = within(within(taskflow).getByRole("list", { name: "Tech" })).getAllByRole(
      "listitem",
    );
    expect(tags.map((t) => t.textContent)).toEqual(["TypeScript", "Next.js"]);
  });

  it("links to the repo and live demo when both exist", () => {
    render(<ProjectsSection projects={[both]} />);
    const taskflow = card("TaskFlow");

    expect(within(taskflow).getByRole("link", { name: "TaskFlow source code" })).toHaveAttribute(
      "href",
      "https://github.com/example/taskflow",
    );
    expect(within(taskflow).getByRole("link", { name: "TaskFlow live demo" })).toHaveAttribute(
      "href",
      "https://taskflow.example.com",
    );
  });

  it("hides the demo link when a project has no demo", () => {
    render(<ProjectsSection projects={[repoOnly]} />);
    const budgetly = card("Budgetly");

    expect(within(budgetly).getAllByRole("link")).toHaveLength(1);
    expect(within(budgetly).getByRole("link", { name: "Budgetly source code" })).toBeVisible();
    expect(within(budgetly).queryByRole("link", { name: /live demo/ })).not.toBeInTheDocument();
  });

  it("hides the repo link when a project has no repo", () => {
    render(<ProjectsSection projects={[demoOnly]} />);
    const vault = card("Snippet Vault");

    expect(within(vault).getAllByRole("link")).toHaveLength(1);
    expect(within(vault).getByRole("link", { name: "Snippet Vault live demo" })).toBeVisible();
    expect(within(vault).queryByRole("link", { name: /source code/ })).not.toBeInTheDocument();
  });

  it("opens external links in a new tab without leaking the opener", () => {
    render(<ProjectsSection projects={[both]} />);

    const links = within(card("TaskFlow")).getAllByRole("link");
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
