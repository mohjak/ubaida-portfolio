import Image from "next/image";
import type { Basics } from "@/content/profile";

type HeroProps = {
  basics: Basics;
  cvPath: string;
};

const ctaBase =
  "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500";

/** Hero Section: who Ubaida is at a glance, plus the two calls to action. No nav anchor. */
export function Hero({ basics, cvPath }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex flex-col-reverse items-start gap-8 py-12 sm:flex-row sm:items-center sm:justify-between sm:py-16"
    >
      <div className="flex flex-col gap-3">
        <h1 id="hero-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
          {basics.name}
        </h1>
        <p className="text-xl font-medium text-zinc-700 dark:text-zinc-300">{basics.headline}</p>
        <p className="text-zinc-600 dark:text-zinc-400">{basics.pitch}</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{basics.location}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href="#contact"
            className={`${ctaBase} bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300`}
          >
            Contact me
          </a>
          <a
            href={cvPath}
            download
            className={`${ctaBase} border border-zinc-200 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900`}
          >
            Download CV
          </a>
        </div>
      </div>
      <Image
        src={basics.photo.src}
        alt={basics.photo.alt}
        width={160}
        height={160}
        preload
        unoptimized
        className="size-32 shrink-0 rounded-full border border-zinc-200 object-cover sm:size-40 dark:border-zinc-800"
      />
    </section>
  );
}
