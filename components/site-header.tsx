import { profile } from "@/content/profile";
import { NAV_SECTIONS } from "@/lib/sections";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3">
        {/* "#top" scrolls to the top of the document per the HTML spec; no element needs that id. */}
        <a href="#top" className="font-semibold tracking-tight">
          {profile.basics.name}
        </a>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <nav aria-label="Sections">
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {NAV_SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
