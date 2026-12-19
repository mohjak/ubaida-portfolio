import { describe, expect, it } from "vitest";
import { slug } from "./slug";

describe("slug", () => {
  it("lowercases and joins words with single dashes", () => {
    expect(slug("Snippet Vault")).toBe("snippet-vault");
  });

  it("collapses runs of punctuation and spaces into one dash", () => {
    expect(slug("Node.js & Tailwind CSS")).toBe("node-js-tailwind-css");
  });

  it("trims leading and trailing dashes", () => {
    expect(slug("[Placeholder] TaskFlow!")).toBe("placeholder-taskflow");
  });
});
