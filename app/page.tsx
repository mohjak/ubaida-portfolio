import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { ExperienceSection } from "@/components/experience-section";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SkillsSection } from "@/components/skills-section";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <main>
      <Hero basics={profile.basics} cvPath={profile.cvPath} />
      <About about={profile.about} />
      <ExperienceSection roles={profile.experience} />
      <Projects />
      <SkillsSection groups={profile.skills} />
      <Contact />
    </main>
  );
}
