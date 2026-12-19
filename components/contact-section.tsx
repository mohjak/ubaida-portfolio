import type { Contact, Link } from "@/content/profile";
import { DownloadCvLink } from "./button-link";
import { Section } from "./section";

type ContactSectionProps = {
  contact: Contact;
  cvPath: string;
};

/** Contact Section: call to action, email and profile links, and the CV download. */
export function ContactSection({ contact, cvPath }: ContactSectionProps) {
  const externalLinks: Link[] = [
    { label: "GitHub", href: contact.github },
    { label: "LinkedIn", href: contact.linkedin },
    ...contact.other,
  ];
  return (
    <Section id="contact" title="Contact">
      <p className="text-zinc-600 dark:text-zinc-400">{contact.callToAction}</p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <li>
          <a href={`mailto:${contact.email}`} className={linkClass}>
            {contact.email}
          </a>
        </li>
        {externalLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <DownloadCvLink cvPath={cvPath} variant="primary" />
      </div>
    </Section>
  );
}

const linkClass = "font-medium underline underline-offset-4";
