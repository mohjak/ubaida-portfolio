import { profile, type Contact as ContactLinks, type Link } from "@/content/profile";
import { Section } from "./section";

type ContactProps = {
  /** Defaults to the Profile content; overridable so tests can exercise any set of links. */
  contact?: ContactLinks;
};

export function Contact({ contact = profile.contact }: ContactProps) {
  const links: Link[] = [
    { label: contact.email, href: `mailto:${contact.email}` },
    { label: "GitHub", href: contact.github },
    { label: "LinkedIn", href: contact.linkedin },
    ...contact.other,
  ];
  return (
    <Section id="contact" title="Contact">
      <p className="text-zinc-600 dark:text-zinc-400">{contact.callToAction}</p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="font-medium underline underline-offset-4">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href={profile.cvPath}
        download
        className="mt-8 inline-block rounded-md bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Download CV
      </a>
    </Section>
  );
}
