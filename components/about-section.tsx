import type { About as AboutContent } from "@/content/profile";
import { Section } from "./section";

type AboutSectionProps = {
  about: AboutContent;
};

/** About Section (`#about`): the bio paragraphs. */
export function AboutSection({ about }: AboutSectionProps) {
  return (
    <Section id="about" title="About">
      <div className="flex flex-col gap-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
