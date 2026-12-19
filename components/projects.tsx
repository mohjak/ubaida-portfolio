import Image from "next/image";
import { profile, type Project } from "@/content/profile";
import { Section } from "./section";

type ProjectsProps = {
  projects?: Project[];
};

function slug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** The Projects Section: a responsive grid of project cards. */
export function Projects({ projects = profile.projects }: ProjectsProps) {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${slug(project.name)}`;
  return (
    <article
      aria-labelledby={headingId}
      className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800"
    >
      <Image
        src={project.screenshot.src}
        alt={project.screenshot.alt}
        width={1280}
        height={720}
        unoptimized
        className="aspect-video w-full border-b border-zinc-200 bg-zinc-100 object-cover dark:border-zinc-800 dark:bg-zinc-900"
      />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 id={headingId} className="text-lg font-semibold tracking-tight">
          {project.name}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{project.description}</p>
        <ul aria-label="Tech" className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {tech}
            </li>
          ))}
        </ul>
        {(project.links.repo || project.links.demo) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            {project.links.repo && (
              <ExternalLink href={project.links.repo} label={`${project.name} source code`}>
                Source code
              </ExternalLink>
            )}
            {project.links.demo && (
              <ExternalLink href={project.links.demo} label={`${project.name} live demo`}>
                Live demo
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

type ExternalLinkProps = {
  href: string;
  /** Accessible name; must contain the visible text (WCAG 2.5.3). */
  label: string;
  children: string;
};

function ExternalLink({ href, label, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
    >
      {children}
    </a>
  );
}
