import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { profile } from "@/content/profile";

/** The single page: wires each Section to its slice of the Profile content. */
export default function Home() {
  return (
    <main>
      <HeroSection basics={profile.basics} cvPath={profile.cvPath} />
      <AboutSection about={profile.about} />
      <ExperienceSection roles={profile.experience} />
      <ProjectsSection projects={profile.projects} />
      <SkillsSection groups={profile.skills} />
      <ContactSection contact={profile.contact} cvPath={profile.cvPath} />
    </main>
  );
}
