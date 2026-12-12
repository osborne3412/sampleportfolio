import Link from "next/link";
import { ArrowRight, CornerDownRight } from "lucide-react";
import { caseStudies, sections, ui, type CaseStudy } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RichText } from "@/components/ui/RichText";
import { Badge, Container, SectionHeading, Tag } from "@/components/ui/primitives";

export function SelectedWork() {
  const [featured, ...rest] = caseStudies;

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-border py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="work-title"
          eyebrow={sections.work.eyebrow}
          title={sections.work.title}
          description={sections.work.description}
          aside={
            <p className="label-mono text-subtle">
              {String(caseStudies.length).padStart(2, "0")} {ui.caseStudiesCount}
            </p>
          }
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {featured ? <ProjectCard study={featured} index={0} featured /> : null}
          {rest.map((study, i) => (
            <ProjectCard key={study.slug} study={study} index={i + 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectCard({
  study,
  index,
  featured = false,
}: {
  study: CaseStudy;
  index: number;
  featured?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[10px] border border-border bg-surface transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-card has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent",
        featured && "lg:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr]",
      )}
    >
      <div className={cn("border-b border-border", featured && "lg:border-b-0 lg:border-r")}>
        <MediaFrame
          media={study.cover}
          priority={featured}
          sizes={featured ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 1024px) 540px, 100vw"}
          className={cn(featured && "lg:h-full lg:aspect-auto lg:min-h-[340px]")}
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge>{study.badge}</Badge>
          <span className="label-mono text-subtle">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-4 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-fg sm:text-[22px]">
          <Link
            href={`/work/${study.slug}`}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {study.title}
          </Link>
          {study.period ? (
            <span className="ml-2 font-mono text-[13px] font-normal tracking-normal text-subtle">
              {study.period}
            </span>
          ) : null}
        </h3>

        <p className="mt-2 text-[14px] leading-relaxed text-muted">{study.summary}</p>

        <p className="mt-4 flex gap-2 text-[14px] leading-snug text-fg">
          <CornerDownRight className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
          <span>
            <span className="sr-only">{ui.outcome}: </span>
            <RichText text={study.outcome} />
          </span>
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
          {study.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-medium text-fg"
        >
          {ui.readCaseStudy}
          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
