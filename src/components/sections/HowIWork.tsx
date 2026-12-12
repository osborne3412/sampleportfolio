import { Compass, Layers, SquareTerminal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { process, sections, toolkit, ui, type IconName } from "@/data/portfolio";
import { Container, SectionHeading } from "@/components/ui/primitives";

const icons: Partial<Record<IconName, LucideIcon>> = {
  compass: Compass,
  layers: Layers,
  terminal: SquareTerminal,
};

export function HowIWork() {
  return (
    <section id="process" aria-labelledby="process-title" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="process-title"
          eyebrow={sections.process.eyebrow}
          title={sections.process.title}
          description={sections.process.description}
        />

        {/* Bento: hairline grid built from a 1px gap over the border color */}
        <div className="grid gap-px overflow-hidden rounded-[10px] border border-border bg-border lg:grid-cols-3">
          {process.map((step) => {
            const Icon = icons[step.icon];
            return (
              <article key={step.index} className="flex flex-col bg-surface p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] text-subtle">
                    {step.index} <span className="text-border-strong">/</span>
                  </span>
                  {Icon ? (
                    <span className="flex size-8 items-center justify-center rounded-md border border-border bg-elevated text-muted">
                      <Icon className="size-4" aria-hidden />
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-8 text-[17px] font-semibold tracking-[-0.015em] text-fg">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.text}</p>
                <div className="mt-auto pt-8">
                  <p className="label-mono mb-2.5 text-[10px] text-subtle">{ui.outputs}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {step.outputs.map((output) => (
                      <li
                        key={output}
                        className="rounded border border-border bg-canvas/60 px-2 py-1 font-mono text-[11px] text-muted"
                      >
                        {output}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}

          {/* Toolkit row spans the full bento width */}
          <div className="bg-surface p-6 sm:p-7 lg:col-span-3">
            <p className="label-mono mb-5 text-subtle">{ui.toolkit}</p>
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {toolkit.map((group) => (
                <div key={group.group}>
                  <dt className="mb-2 text-[13px] font-medium text-fg">{group.group}</dt>
                  <dd className="text-[13px] leading-relaxed text-muted">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
