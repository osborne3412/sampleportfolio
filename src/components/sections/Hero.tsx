import { ArrowDown, Download } from "lucide-react";
import { hero } from "@/data/portfolio";
import { ButtonLink, nudge } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";
import { PixelGrid } from "./PixelGrid";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-[560px] items-center overflow-hidden sm:min-h-[min(calc(100svh-3.5rem),760px)]">
      <PixelGrid />

      <Container className="relative py-16 sm:py-20">
        <h1
          id="hero-title"
          data-hero-copy
          className="max-w-[19ch] text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] text-fg text-balance sm:text-[52px] lg:text-[64px] motion-safe:animate-fade-up motion-safe:[animation-delay:60ms]"
        >
          {hero.headline.lead} <span className="text-subtle">{hero.headline.emphasis}</span>
        </h1>

        <p data-hero-copy className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-muted sm:text-[18px] motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]">
          {hero.subheadline}
        </p>

        <div data-hero-copy className="mt-8 flex w-fit flex-wrap items-center gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:180ms]">
          <ButtonLink href={hero.primaryCta.href}>
            {hero.primaryCta.label}
            <ArrowDown className={nudge.down} aria-hidden />
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="secondary" download>
            <Download className={nudge.down} aria-hidden />
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
