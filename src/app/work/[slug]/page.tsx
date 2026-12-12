import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy, site, ui } from "@/data/portfolio";
import { BlockRenderer } from "@/components/case-study/Blocks";
import { CaseStudyHeader, CaseStudyLinks } from "@/components/case-study/CaseStudyHeader";
import { NextProject } from "@/components/case-study/NextProject";
import { TableOfContents } from "@/components/case-study/TableOfContents";
import { Contact } from "@/components/sections/Contact";
import { Container } from "@/components/ui/primitives";

// Every case study is prerendered at build time. Unknown slugs hit notFound()
// (with Cache Components enabled, `dynamicParams` is not available).
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };

  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${study.title} · ${site.name}`,
      description: study.summary,
      type: "article",
      url: `/work/${study.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((s) => s.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const toc = study.sections.map(({ id, title }) => ({ id, title }));

  return (
    <>
      <Container>
        <CaseStudyHeader study={study} />

        <div className="mt-16 grid gap-12 pb-20 sm:mt-20 lg:grid-cols-[200px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <TableOfContents items={toc} />
          </aside>

          <article className="min-w-0">
            {study.sections.map((section, i) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="border-t border-border py-12 first:border-t-0 first:pt-0"
              >
                <p className="font-mono text-[12px] text-subtle">{String(i + 1).padStart(2, "0")}</p>
                <h2
                  id={`${section.id}-title`}
                  className="mt-2 text-[26px] font-semibold leading-tight tracking-[-0.025em] text-fg sm:text-[30px]"
                >
                  {section.title}
                </h2>
                <div className="mt-6 space-y-6">
                  {section.blocks.map((block, j) => (
                    <BlockRenderer key={j} block={block} />
                  ))}
                </div>
              </section>
            ))}

            {study.links?.length ? (
              <div className="flex flex-col gap-4 rounded-[10px] border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="label-mono text-subtle">{ui.exploreBuild.label}</p>
                  <p className="mt-1 text-[15px] text-fg">{ui.exploreBuild.text}</p>
                </div>
                <CaseStudyLinks links={study.links} />
              </div>
            ) : null}

            {next && next.slug !== study.slug ? (
              <div className="mt-12">
                <NextProject study={next} />
              </div>
            ) : null}
          </article>
        </div>
      </Container>

      <Contact />
    </>
  );
}
