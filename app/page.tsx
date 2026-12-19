import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <main>
      <Hero basics={profile.basics} cvPath={profile.cvPath} />
      <About about={profile.about} />
    </main>
  );
}
