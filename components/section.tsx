import type { ReactNode } from "react";
import type { NavSectionId } from "@/lib/sections";

type SectionProps = {
  id: NavSectionId;
  title: string;
  children: ReactNode;
};

/** Wrapper every anchored Section renders: an `<h2>`-labelled region at `#id`, offset below the sticky header. */
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-20 py-12">
      <h2 id={headingId} className="mb-6 text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}
