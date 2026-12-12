import { Playground } from "@/components/playground/Playground";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { HowIWork } from "@/components/sections/HowIWork";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      {/* "How I Build" = live proof (playground) + operating system (process) */}
      <div id="how-i-build">
        <Playground />
        <HowIWork />
      </div>
      <Experience />
      <Contact />
    </>
  );
}
