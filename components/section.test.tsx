import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Section } from "./section";

describe("Section", () => {
  it("is a landmark named by its heading, reachable at its anchor", () => {
    render(
      <Section id="skills" title="Skills">
        <p>TypeScript</p>
      </Section>,
    );
    const region = screen.getByRole("region", { name: "Skills" });
    expect(region).toHaveAttribute("id", "skills");
    expect(screen.getByRole("heading", { level: 2, name: "Skills" })).toBeInTheDocument();
    expect(region).toHaveTextContent("TypeScript");
  });
});
