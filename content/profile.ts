/**
 * Profile content: the single source of every piece of text, link and image
 * on the page (see GLOSSARY.md and docs/adr/0001). Sections only render it.
 *
 * Fields mirror docs/content-request.md.
 */

/** A month in `YYYY-MM` form, e.g. `"2023-04"`. */
export type YearMonth = `${number}-${number}`;

/** An image served from `public/`. `src` is a root-relative path like `/images/photo.jpg`. */
export type ImageRef = {
  src: string;
  alt: string;
};

export type Link = {
  label: string;
  href: string;
};

export type Basics = {
  name: string;
  /** Job title / headline, e.g. "Full-stack Engineer". */
  headline: string;
  /** One-line pitch for the top of the page (at most 15 words). */
  pitch: string;
  /** City/country, or "Remote". */
  location: string;
  /** Square professional photo, at least 800×800. */
  photo: ImageRef;
};

export type About = {
  /** 2–4 short paragraphs. */
  paragraphs: string[];
};

export type Role = {
  company: string;
  title: string;
  start: YearMonth;
  /** `"present"` for the current role. */
  end: YearMonth | "present";
  /** 2–4 bullet points of impact. */
  highlights: string[];
};

export type Project = {
  name: string;
  /** 1–2 sentences. */
  description: string;
  tech: string[];
  /** Source repo and/or live demo; at least one should be present. */
  links: {
    repo?: string;
    demo?: string;
  };
  /** 16:9 screenshot, at least 1280×720. */
  screenshot: ImageRef;
};

export type SkillGroup = {
  /** e.g. "Languages", "Frameworks", "Tools", "Cloud". */
  name: string;
  items: string[];
};

export type Contact = {
  /** One or two sentences inviting recruiters to get in touch. */
  callToAction: string;
  /** Shown publicly and used for the `mailto:` link. */
  email: string;
  github: string;
  linkedin: string;
  /** Any other profiles to link to. */
  other: Link[];
};

export type Profile = {
  /**
   * `true` while the content below is Placeholder content. Set to `false`
   * only once every field has been replaced with Ubaida's real content.
   */
  isPlaceholder: boolean;
  basics: Basics;
  about: About;
  /** Most recent first. */
  experience: Role[];
  /** 3–5 projects. */
  projects: Project[];
  skills: SkillGroup[];
  contact: Contact;
  /** Root-relative path to the CV PDF in `public/`, e.g. `/cv.pdf`. */
  cvPath: string;
};

// ---------------------------------------------------------------------------
// PLACEHOLDER CONTENT — NOT REAL. Replace with Ubaida's content
// (checklist: docs/content-request.md) and set `isPlaceholder` to false.
// ---------------------------------------------------------------------------
export const profile: Profile = {
  isPlaceholder: true,
  basics: {
    name: "Ubaida (Placeholder)",
    headline: "Full-stack Software Engineer",
    pitch: "[Placeholder] I build fast, accessible web apps that teams enjoy maintaining.",
    location: "Remote",
    photo: {
      src: "/placeholder/photo.svg",
      alt: "Placeholder portrait of Ubaida",
    },
  },
  about: {
    paragraphs: [
      "[Placeholder] I'm a software developer who enjoys turning fuzzy product ideas into reliable, well-tested features.",
      "[Placeholder] Most of my recent work is TypeScript end to end: React and Next.js on the front, Node.js and PostgreSQL behind it.",
      "[Placeholder] I'm looking for a product-focused team where I can own features from design to deployment.",
    ],
  },
  experience: [
    {
      company: "[Placeholder] Acme Corp",
      title: "Software Engineer",
      start: "2023-03",
      end: "present",
      highlights: [
        "[Placeholder] Cut page load time by 40% by moving the dashboard to server-rendered React.",
        "[Placeholder] Led the migration of 120k lines from JavaScript to TypeScript with zero downtime.",
        "[Placeholder] Mentored three junior developers through their first production releases.",
      ],
    },
    {
      company: "[Placeholder] Globex",
      title: "Junior Developer",
      start: "2021-06",
      end: "2023-02",
      highlights: [
        "[Placeholder] Built the customer self-service portal used by 10k monthly users.",
        "[Placeholder] Raised test coverage of the billing service from 30% to 85%.",
      ],
    },
  ],
  projects: [
    {
      name: "[Placeholder] TaskFlow",
      description:
        "[Placeholder] A keyboard-first task manager with offline sync and real-time collaboration.",
      tech: ["TypeScript", "Next.js", "PostgreSQL"],
      links: {
        repo: "https://github.com/example/taskflow",
        demo: "https://taskflow.example.com",
      },
      screenshot: {
        src: "/placeholder/project.svg",
        alt: "Placeholder screenshot of TaskFlow",
      },
    },
    {
      name: "[Placeholder] Budgetly",
      description:
        "[Placeholder] A personal finance tracker that categorises bank exports automatically.",
      tech: ["React", "Node.js", "SQLite"],
      links: {
        repo: "https://github.com/example/budgetly",
      },
      screenshot: {
        src: "/placeholder/project.svg",
        alt: "Placeholder screenshot of Budgetly",
      },
    },
    {
      name: "[Placeholder] Snippet Vault",
      description: "[Placeholder] A CLI and web app for saving and searching code snippets.",
      tech: ["Go", "SvelteKit"],
      links: {
        demo: "https://snippets.example.com",
      },
      screenshot: {
        src: "/placeholder/project.svg",
        alt: "Placeholder screenshot of Snippet Vault",
      },
    },
  ],
  skills: [
    { name: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
    { name: "Frameworks", items: ["React", "Next.js", "Node.js", "Tailwind CSS"] },
    { name: "Tools", items: ["Git", "Docker", "Vitest", "GitHub Actions"] },
    { name: "Cloud", items: ["AWS", "Vercel"] },
  ],
  contact: {
    callToAction:
      "[Placeholder] I'm open to full-time roles and interesting collaborations. Email is the quickest way to reach me.",
    email: "ubaida@example.com",
    github: "https://github.com/example",
    linkedin: "https://www.linkedin.com/in/example",
    other: [],
  },
  cvPath: "/placeholder/cv.pdf",
};
