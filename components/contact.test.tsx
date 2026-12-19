import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile, type Contact as ContactLinks } from "@/content/profile";
import { Contact } from "./contact";

describe("Contact", () => {
  it("renders as the Contact region", () => {
    render(<Contact />);
    expect(screen.getByRole("region", { name: "Contact" })).toHaveAttribute("id", "contact");
  });

  it("shows the profile call to action", () => {
    render(<Contact />);
    const region = screen.getByRole("region", { name: "Contact" });
    expect(within(region).getByText(profile.contact.callToAction)).toBeInTheDocument();
  });

  it("links the profile email with mailto:", () => {
    render(<Contact />);
    const region = screen.getByRole("region", { name: "Contact" });
    expect(within(region).getByRole("link", { name: profile.contact.email })).toHaveAttribute(
      "href",
      `mailto:${profile.contact.email}`,
    );
  });

  it("links GitHub and LinkedIn from the profile", () => {
    render(<Contact />);
    const region = screen.getByRole("region", { name: "Contact" });
    expect(within(region).getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      profile.contact.github,
    );
    expect(within(region).getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      profile.contact.linkedin,
    );
  });

  it("renders every other contact link", () => {
    const contact: ContactLinks = {
      callToAction: "Say hello.",
      email: "someone@example.com",
      github: "https://github.com/someone",
      linkedin: "https://www.linkedin.com/in/someone",
      other: [
        { label: "Blog", href: "https://blog.example.com" },
        { label: "Mastodon", href: "https://mastodon.example/@someone" },
      ],
    };
    render(<Contact contact={contact} />);
    const region = screen.getByRole("region", { name: "Contact" });
    expect(
      within(region)
        .getAllByRole("link")
        .map((link) => [link.textContent, link.getAttribute("href")]),
    ).toEqual(
      expect.arrayContaining([
        ["someone@example.com", "mailto:someone@example.com"],
        ["GitHub", "https://github.com/someone"],
        ["LinkedIn", "https://www.linkedin.com/in/someone"],
        ["Blog", "https://blog.example.com"],
        ["Mastodon", "https://mastodon.example/@someone"],
      ]),
    );
  });

  it("offers the profile CV as a download", () => {
    render(<Contact />);
    const region = screen.getByRole("region", { name: "Contact" });
    const cv = within(region).getByRole("link", { name: "Download CV" });
    expect(cv).toHaveAttribute("href", profile.cvPath);
    expect(cv).toHaveAttribute("download");
  });
});
