/**
 * Profile content: the single source of every piece of text, link and image
 * on the page (see GLOSSARY.md and docs/adr/0001). Sections only render it.
 *
 * Fields mirror docs/content-request.md.
 */

type Month = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12";

/** A month in zero-padded `YYYY-MM` form, e.g. `"2023-04"` (not `"2023-4"`). */
export type YearMonth = `${number}-${Month}`;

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
    headline: "[Placeholder] Full-stack Software Engineer",
    pitch: "[Placeholder] I build fast, accessible web apps that teams enjoy maintaining.",
    location: "[Placeholder] Remote",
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
      title: "[Placeholder] Software Engineer",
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
      title: "[Placeholder] Junior Developer",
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
      tech: ["[Placeholder] TypeScript", "[Placeholder] Next.js", "[Placeholder] PostgreSQL"],
      links: {
        repo: "https://github.com/placeholder/taskflow",
        demo: "https://taskflow.placeholder.example.com",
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
      tech: ["[Placeholder] React", "[Placeholder] Node.js", "[Placeholder] SQLite"],
      links: {
        repo: "https://github.com/placeholder/budgetly",
      },
      screenshot: {
        src: "/placeholder/project.svg",
        alt: "Placeholder screenshot of Budgetly",
      },
    },
    {
      name: "[Placeholder] Snippet Vault",
      description: "[Placeholder] A CLI and web app for saving and searching code snippets.",
      tech: ["[Placeholder] Go", "[Placeholder] SvelteKit"],
      links: {
        demo: "https://snippets.placeholder.example.com",
      },
      screenshot: {
        src: "/placeholder/project.svg",
        alt: "Placeholder screenshot of Snippet Vault",
      },
    },
  ],
  skills: [
    {
      name: "[Placeholder] Languages",
      items: [
        "[Placeholder] TypeScript",
        "[Placeholder] JavaScript",
        "[Placeholder] Python",
        "[Placeholder] SQL",
      ],
    },
    {
      name: "[Placeholder] Frameworks",
      items: [
        "[Placeholder] React",
        "[Placeholder] Next.js",
        "[Placeholder] Node.js",
        "[Placeholder] Tailwind CSS",
      ],
    },
    {
      name: "[Placeholder] Tools",
      items: [
        "[Placeholder] Git",
        "[Placeholder] Docker",
        "[Placeholder] Vitest",
        "[Placeholder] GitHub Actions",
      ],
    },
    { name: "[Placeholder] Cloud", items: ["[Placeholder] AWS", "[Placeholder] Vercel"] },
  ],
  contact: {
    callToAction:
      "[Placeholder] I'm open to full-time roles and interesting collaborations. Email is the quickest way to reach me.",
    email: "placeholder@example.com",
    github: "https://github.com/placeholder",
    linkedin: "https://www.linkedin.com/in/placeholder",
    other: [],
  },
  cvPath: "/placeholder/cv.pdf",
};
