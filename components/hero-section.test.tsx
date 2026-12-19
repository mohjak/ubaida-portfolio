import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Basics } from "@/content/profile";
import { HeroSection } from "./hero-section";

// Deliberately differs from content/profile.ts so hard-coded copy would fail.
const basics: Basics = {
  name: "Test Person",
  headline: "Staff Test Engineer",
  pitch: "I write tests that catch hard-coded content.",
  location: "Testville, Nowhere",
  photo: { src: "/test/me.png", alt: "Test Person smiling at the camera" },
};

describe("HeroSection", () => {
  it("shows the name as the page heading", () => {
    render(<HeroSection basics={basics} cvPath="/test/cv.pdf" />);
    expect(screen.getByRole("heading", { level: 1, name: "Test Person" })).toBeInTheDocument();
  });

  it("shows the headline, pitch and location", () => {
    render(<HeroSection basics={basics} cvPath="/test/cv.pdf" />);
    expect(screen.getByText("Staff Test Engineer")).toBeInTheDocument();
    expect(screen.getByText("I write tests that catch hard-coded content.")).toBeInTheDocument();
    expect(screen.getByText("Testville, Nowhere")).toBeInTheDocument();
  });

  it("shows the photo with its alt text", () => {
    render(<HeroSection basics={basics} cvPath="/test/cv.pdf" />);
    const photo = screen.getByRole("img", { name: "Test Person smiling at the camera" });
    expect(photo).toHaveAttribute("src", "/test/me.png");
  });

  it("links 'Contact me' to the Contact Section", () => {
    render(<HeroSection basics={basics} cvPath="/test/cv.pdf" />);
    expect(screen.getByRole("link", { name: "Contact me" })).toHaveAttribute("href", "#contact");
  });

  it("links 'Download CV' to the CV file as a download", () => {
    render(<HeroSection basics={basics} cvPath="/test/cv.pdf" />);
    const cv = screen.getByRole("link", { name: "Download CV" });
    expect(cv).toHaveAttribute("href", "/test/cv.pdf");
    expect(cv).toHaveAttribute("download");
  });
});
