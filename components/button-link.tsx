import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500";

const variants = {
  primary:
    "bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300",
  secondary: "border border-zinc-200 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900",
} as const;

type ButtonLinkProps = {
  href: string;
  variant: keyof typeof variants;
  download?: boolean;
  children: ReactNode;
};

/** A link styled as a call-to-action button. */
export function ButtonLink({ href, variant, download, children }: ButtonLinkProps) {
  return (
    <a href={href} download={download} className={`${base} ${variants[variant]}`}>
      {children}
    </a>
  );
}

type DownloadCvLinkProps = {
  cvPath: string;
  variant: keyof typeof variants;
};

/** The "Download CV" call to action, shared by every Section that offers the CV. */
export function DownloadCvLink({ cvPath, variant }: DownloadCvLinkProps) {
  return (
    <ButtonLink href={cvPath} variant={variant} download>
      Download CV
    </ButtonLink>
  );
}
