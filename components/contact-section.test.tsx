import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Contact } from "@/content/profile";
import { ContactSection } from "./contact-section";

// Deliberately differs from content/profile.ts so hard-coded copy would fail.
const contact: Contact = {
  callToAction: "Say hello to the test person.",
  email: "someone@test.invalid",
  github: "https://github.com/test-someone",
  linkedin: "https://www.linkedin.com/in/test-someone",
  other: [
    { label: "Blog", href: "https://blog.test.invalid" },
    { label: "Mastodon", href: "https://mastodon.test.invalid/@someone" },
  ],
};
const cvPath = "/test/someone-cv.pdf";

function renderContact() {
  render(<ContactSection contact={contact} cvPath={cvPath} />);
  return screen.getByRole("region", { name: "Contact" });
}

describe("ContactSection", () => {
  it("renders as the Contact region", () => {
    expect(renderContact()).toHaveAttribute("id", "contact");
  });

  it("shows the call to action", () => {
    const region = renderContact();
    expect(within(region).getByText("Say hello to the test person.")).toBeInTheDocument();
  });

  it("links the email with mailto: in the same tab", () => {
    const region = renderContact();
    const email = within(region).getByRole("link", { name: "someone@test.invalid" });
    expect(email).toHaveAttribute("href", "mailto:someone@test.invalid");
    expect(email).not.toHaveAttribute("target");
  });

  it("renders GitHub, LinkedIn and every other contact link", () => {
    const region = renderContact();
    expect(
      within(region)
        .getAllByRole("link")
        .map((link) => [link.textContent, link.getAttribute("href")]),
    ).toEqual(
      expect.arrayContaining([
        ["GitHub", "https://github.com/test-someone"],
        ["LinkedIn", "https://www.linkedin.com/in/test-someone"],
        ["Blog", "https://blog.test.invalid"],
        ["Mastodon", "https://mastodon.test.invalid/@someone"],
      ]),
    );
  });

  it("opens external profile links in a new tab without leaking the opener", () => {
    const region = renderContact();
    for (const name of ["GitHub", "LinkedIn", "Blog", "Mastodon"]) {
      const link = within(region).getByRole("link", { name });
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("offers the given CV path as a download", () => {
    const region = renderContact();
    const cv = within(region).getByRole("link", { name: "Download CV" });
    expect(cv).toHaveAttribute("href", "/test/someone-cv.pdf");
    expect(cv).toHaveAttribute("download");
  });
});
