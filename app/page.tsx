import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <main>
      <Hero basics={profile.basics} cvPath={profile.cvPath} />
      <About about={profile.about} />
      <Contact />
    </main>
  );
}
