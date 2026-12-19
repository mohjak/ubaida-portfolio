import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <p className="mx-auto max-w-3xl px-6 py-8 text-sm text-zinc-600 dark:text-zinc-400">
        © {new Date().getFullYear()} {profile.basics.name}
      </p>
    </footer>
  );
}
