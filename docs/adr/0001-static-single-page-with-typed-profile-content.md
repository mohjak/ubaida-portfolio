# Static single-page Next.js site driven by a typed Profile content file

The portfolio is one page built with Next.js (App Router, TypeScript, Tailwind v4) and has no server features, so it can be exported as static files. Every piece of text, link and image reference lives in one typed **Profile content** file (`content/profile.ts`). Components only render it. We chose this so Ubaida's real content can be swapped in later by editing data alone: the type makes the compiler reject content that doesn't fit, and no component has to change.

## Considered Options

- **Astro**: arguably a better fit for a static portfolio, but Next.js was preferred for familiarity and room to grow.
- **Multi-page with project detail pages, or an MDX blog**: deferred to keep the demo small enough to finish in one sitting.
- **Contact form**: rejected for now; there is no backend while the site runs locally only, so Contact uses `mailto:` and social links.
