import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, expectTypeOf, it } from "vitest";
import { profile, type Profile, type YearMonth } from "./profile";

/** Collects every string in the object with its path, so empty ones can be reported by name. */
function stringsIn(value: unknown, path = "profile"): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => stringsIn(v, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => stringsIn(v, `${path}.${k}`));
  }
  return [];
}

describe("profile", () => {
  it("is typed as Profile", () => {
    expectTypeOf(profile).toEqualTypeOf<Profile>();
  });

  it("has no empty strings anywhere", () => {
    const empty = stringsIn(profile)
      .filter(([, s]) => s.trim() === "")
      .map(([path]) => path);
    expect(empty).toEqual([]);
  });

  it("has every required list filled in", () => {
    expect(profile.about.paragraphs.length).toBeGreaterThan(0);
    expect(profile.experience.length).toBeGreaterThan(0);
    for (const role of profile.experience) {
      expect(role.highlights.length).toBeGreaterThan(0);
    }
    expect(profile.projects.length).toBeGreaterThan(0);
    for (const project of profile.projects) {
      expect(project.tech.length).toBeGreaterThan(0);
    }
    expect(profile.skills.length).toBeGreaterThan(0);
    for (const group of profile.skills) {
      expect(group.items.length).toBeGreaterThan(0);
    }
  });

  it("points every image and the CV at a file in public/", () => {
    const paths = [
      profile.basics.photo.src,
      ...profile.projects.map((p) => p.screenshot.src),
      profile.cvPath,
    ];
    const missing = paths.filter(
      (p) => !p.startsWith("/") || !existsSync(path.join(process.cwd(), "public", p)),
    );
    expect(missing).toEqual([]);
  });

  it("uses a valid email and absolute https links", () => {
    expect(profile.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    const links = [
      profile.contact.github,
      profile.contact.linkedin,
      ...profile.contact.other.map((l) => l.href),
      ...profile.projects
        .flatMap((p) => [p.links.repo, p.links.demo])
        .filter((l) => l !== undefined),
    ];
    for (const link of links) {
      expect(new URL(link).protocol).toBe("https:");
    }
  });

  it("gives every project at least one link", () => {
    for (const project of profile.projects) {
      expect(project.links.repo ?? project.links.demo).toBeDefined();
    }
  });

  it("only types zero-padded months as YearMonth", () => {
    expectTypeOf<"2023-04">().toExtend<YearMonth>();
    expectTypeOf<"2023-4">().not.toExtend<YearMonth>();
    expectTypeOf<"2023-13">().not.toExtend<YearMonth>();
  });

  it("writes every month as zero-padded YYYY-MM", () => {
    const months = profile.experience.flatMap((role) =>
      role.end === "present" ? [role.start] : [role.start, role.end],
    );
    for (const month of months) {
      expect(month).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
    }
  });

  // Placeholder content must never ship by accident (GLOSSARY.md).
  const PLACEHOLDER_MARKER = /placeholder/i;
  /** Fields whose format can't carry a marker (validated elsewhere). */
  const UNMARKABLE = /^profile\.experience\[\d+\]\.(start|end)$/;

  if (profile.isPlaceholder) {
    it("marks every piece of Placeholder content as placeholder", () => {
      const unmarked = stringsIn(profile)
        .filter(([path, s]) => !UNMARKABLE.test(path) && !PLACEHOLDER_MARKER.test(s))
        .map(([path]) => path);
      expect(unmarked).toEqual([]);
    });
  } else {
    it("contains no placeholder marker once isPlaceholder is false", () => {
      const leftovers = stringsIn(profile)
        .filter(([, s]) => PLACEHOLDER_MARKER.test(s))
        .map(([path]) => path);
      expect(leftovers).toEqual([]);
    });
  }
});
