import type { Role, YearMonth } from "@/content/profile";
import { Section } from "./section";

type ExperienceSectionProps = {
  roles: Role[];
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** `"2023-03"` → `"Mar 2023"`. Fixed English month names so output doesn't depend on locale. */
function formatYearMonth(value: YearMonth) {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

function RoleDate({ value }: { value: YearMonth }) {
  return <time dateTime={value}>{formatYearMonth(value)}</time>;
}

/** Experience Section: a timeline of roles, most recent first. */
export function ExperienceSection({ roles }: ExperienceSectionProps) {
  const ordered = [...roles].sort((a, b) => b.start.localeCompare(a.start));
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-10 border-l border-zinc-200 dark:border-zinc-800">
        {ordered.map((role) => (
          <li key={`${role.company}-${role.start}`} className="relative pl-6">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[5px] size-2.5 rounded-full border-2 border-white bg-zinc-400 dark:border-zinc-950 dark:bg-zinc-500"
            />
            <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold">{role.title}</h3>
              <p className="shrink-0 text-sm text-zinc-600 dark:text-zinc-400">
                <RoleDate value={role.start} /> –{" "}
                {role.end === "present" ? "Present" : <RoleDate value={role.end} />}
              </p>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400">{role.company}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-zinc-400 dark:marker:text-zinc-600">
              {role.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
