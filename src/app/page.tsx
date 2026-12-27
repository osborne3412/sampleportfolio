import { Articles } from "@/components/sections/Articles";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { DesignGallery } from "@/components/visual-design/DesignGallery";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <section id="visual-design" aria-labelledby="visual-title" className="overflow-hidden border-t border-border py-20 sm:py-24">
        <DesignGallery />
      </section>
      <Experience />
      <Articles />
      <Contact />
    </>
  );
}
