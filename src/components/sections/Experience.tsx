import { GraduationCap } from "lucide-react";
import { education, experience, sections, ui } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-border py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="experience-title"
          eyebrow={sections.experience.eyebrow}
          title={sections.experience.title}
          description={sections.experience.description}
        />

        <ol className="border-t border-border">
          {experience.map((item) => (
            <li
              key={`${item.role}-${item.period}`}
              className="grid gap-x-10 gap-y-2 border-b border-border py-6 md:grid-cols-[200px_1fr]"
            >
              <div className="flex items-center gap-3 md:block">
                <p className="tabular-nums text-[12px] text-muted">{item.period}</p>
                {item.current ? (
                  <span className="label-caps inline-flex items-center gap-1.5 text-[10px] text-positive md:mt-2">
                    <span aria-hidden className="size-1.5 rounded-full bg-positive" />
                    {ui.current}
                  </span>
                ) : null}
              </div>

              <div className="relative md:border-l md:border-border md:pl-8">
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-[4.5px] top-[7px] hidden size-2 rounded-full border md:block",
                    item.current ? "border-positive bg-positive" : "border-border-strong bg-canvas",
                  )}
                />
                <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-fg">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-[14px] text-muted">
                  {item.org} <span className="text-subtle">·</span> {item.location}
                </p>
                <p className="mt-3 max-w-[62ch] text-[14px] leading-relaxed text-muted">
                  {item.summary}
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1" aria-label="Focus areas">
                  {item.tags.map((tag) => (
                    <li key={tag} className="tabular-nums text-[11px] text-subtle">
                      #{tag.toLowerCase().replace(/\s+/g, "-")}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}

          {/* Education */}
          <li className="grid gap-x-10 gap-y-2 py-6 md:grid-cols-[200px_1fr]">
            <p className="tabular-nums text-[12px] text-muted">{education.year}</p>
            <div className="relative md:border-l md:border-border md:pl-8">
              <span
                aria-hidden
                className="absolute -left-[4.5px] top-[7px] hidden size-2 rounded-full border border-border-strong bg-canvas md:block"
              />
              <h3 className="flex items-center gap-2 text-[16px] font-semibold tracking-[-0.01em] text-fg">
                <GraduationCap className="size-4 text-subtle" aria-hidden />
                {education.degree}
              </h3>
              {education.institution ? (
                <p className="mt-0.5 text-[14px] text-muted">{education.institution}</p>
              ) : null}
              <p className="mt-3 max-w-[62ch] text-[14px] leading-relaxed text-muted">
                {education.summary}
              </p>
            </div>
          </li>
        </ol>
      </Container>
    </section>
  );
}
