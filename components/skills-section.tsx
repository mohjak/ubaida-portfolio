import type { SkillGroup } from "@/content/profile";
import { Section } from "./section";

type SkillsSectionProps = {
  groups: SkillGroup[];
};

/** Skills Section: each skill group as a heading with its skills as tags. */
export function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 sm:grid-cols-2">
        {groups.map((group) => {
          const headingId = `skills-${group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <div key={group.name}>
              <h3 id={headingId} className="mb-3 text-lg font-semibold">
                {group.name}
              </h3>
              <ul aria-labelledby={headingId} className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
