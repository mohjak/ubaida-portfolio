import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <main>
      <ExperienceSection roles={profile.experience} />
      <SkillsSection groups={profile.skills} />
    </main>
  );
}
