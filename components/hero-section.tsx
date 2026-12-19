import Image from "next/image";
import type { Basics } from "@/content/profile";
import { ButtonLink, DownloadCvLink } from "./button-link";

type HeroSectionProps = {
  basics: Basics;
  cvPath: string;
};

/** Hero Section: who Ubaida is at a glance, plus the two calls to action. No nav anchor. */
export function HeroSection({ basics, cvPath }: HeroSectionProps) {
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
          <ButtonLink href="#contact" variant="primary">
            Contact me
          </ButtonLink>
          <DownloadCvLink cvPath={cvPath} variant="secondary" />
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
