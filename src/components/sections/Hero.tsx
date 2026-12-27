import { ArrowDown, Briefcase, Download, Landmark, MapPin, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { hero, type IconName } from "@/data/portfolio";
import { ButtonLink, nudge } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";

const icons: Partial<Record<IconName, LucideIcon>> = {
  landmark: Landmark,
  workflow: Workflow,
  briefcase: Briefcase,
  "map-pin": MapPin,
};

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-fade-b" />

      <Container className="relative pb-16 pt-16 sm:pb-20 sm:pt-24 lg:pt-28">
        <p className="label-caps flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] tracking-[0.04em] text-muted sm:text-[11px] sm:tracking-[0.08em] motion-safe:animate-fade-up">
          {hero.eyebrow.map((item, index) => (
            <span key={item} className="inline-flex items-center gap-2">
              {index > 0 ? <span aria-hidden className="text-subtle/60">•</span> : null}
              {item}
            </span>
          ))}
        </p>

        <h1
          id="hero-title"
          className="mt-5 max-w-[19ch] text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] text-fg text-balance sm:text-[52px] lg:text-[64px] motion-safe:animate-fade-up motion-safe:[animation-delay:60ms]"
        >
          {hero.headline.lead} <span className="text-subtle">{hero.headline.emphasis}</span>
        </h1>

        <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-muted sm:text-[18px] motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]">
          {hero.subheadline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:180ms]">
          <ButtonLink href={hero.primaryCta.href}>
            {hero.primaryCta.label}
            <ArrowDown className={nudge.down} aria-hidden />
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="secondary" download>
            <Download className={nudge.down} aria-hidden />
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>

        {/* Proof strip */}
        <dl className="mt-14 grid overflow-hidden rounded-2xl shadow-card bg-surface sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
          {hero.proof.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <div
                key={item.label}
                className={[
                  "group flex flex-col gap-2 p-5",
                  index > 0 ? "border-t border-border sm:border-t-0" : "",
                  index % 2 === 1 ? "sm:border-l" : "",
                  index > 1 ? "sm:border-t lg:border-t-0" : "",
                  index > 0 ? "lg:border-l" : "",
                ].join(" ")}
              >
                <dt className="label-caps flex items-center gap-2 text-subtle">
                  {Icon ? <Icon className="size-3.5 transition-colors duration-200 ease-out group-hover:text-accent" aria-hidden /> : null}
                  {item.label}
                </dt>
                <dd className="text-[15px] leading-snug text-fg">{item.value}</dd>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
