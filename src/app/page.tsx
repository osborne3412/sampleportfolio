import { Articles } from "@/components/sections/Articles";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { HowIWork } from "@/components/sections/HowIWork";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { DesignOrbit } from "@/components/visual-design/DesignOrbit";
import { sections } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <section id="visual-design" aria-labelledby="visual-title" className="overflow-hidden border-t border-border py-20 sm:py-24">
        <Container>
          <SectionHeading id="visual-title" {...sections.visual} />
        </Container>
        <DesignOrbit />
      </section>
      <HowIWork />
      <Experience />
      <Articles />
      <Contact />
    </>
  );
}
