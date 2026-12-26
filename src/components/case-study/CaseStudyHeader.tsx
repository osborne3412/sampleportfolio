import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import { ui, type CaseStudy, type LinkItem } from "@/data/portfolio";
import { buttonClasses, nudge } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RichText } from "@/components/ui/RichText";
import { Badge, Tag } from "@/components/ui/primitives";

export function CaseStudyHeader({ study }: { study: CaseStudy }) {
  return (
    <header className="pt-10 sm:pt-14">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 rounded text-[13px] text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        {ui.allWork}
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Badge>{study.badge}</Badge>
        {study.period ? <span className="tabular-nums text-[12px] text-subtle">{study.period}</span> : null}
      </div>

      <h1 className="mt-5 max-w-[20ch] text-[36px] font-semibold leading-[1.06] tracking-[-0.035em] text-fg text-balance sm:text-[48px] lg:text-[56px]">
        {study.title}
      </h1>
      <p className="mt-5 max-w-[62ch] text-[17px] leading-relaxed text-muted">{study.summary}</p>

      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tags">
        {study.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>

      <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl shadow-card bg-border sm:grid-cols-2 lg:grid-cols-4">
        {study.meta.map((item) => (
          <div key={item.label} className="bg-surface p-4">
            <dt className="label-caps text-[10px] text-subtle">{item.label}</dt>
            <dd className="mt-1.5 text-[14px] leading-snug text-fg">
              <RichText text={item.value} />
            </dd>
          </div>
        ))}
      </dl>

      {study.links?.length ? <CaseStudyLinks links={study.links} className="mt-6" /> : null}

      <div className="mt-10 overflow-hidden rounded-[20px] shadow-card">
        <MediaFrame media={study.cover} priority sizes="(min-width: 1120px) 1060px, 100vw" />
      </div>
    </header>
  );
}

export function CaseStudyLinks({ links, className }: { links: LinkItem[]; className?: string }) {
  return (
    <div className={["flex flex-wrap items-center gap-2", className].filter(Boolean).join(" ")}>
      {links.map((link, index) => {
        const isGitHub = /github/i.test(link.label);
        const Icon = isGitHub ? GitHubIcon : Globe;

        if (!link.href) {
          // Placeholder until the URL is added in portfolio.ts
          return (
            <span
              key={link.label}
              aria-disabled="true"
              title="Link coming soon"
              className={buttonClasses({
                variant: index === 0 ? "primary" : "secondary",
                className: "cursor-not-allowed opacity-60",
              })}
            >
              <Icon aria-hidden />
              {link.label}
              <mark className="todo-mark ml-1 text-[10px]">TODO</mark>
            </span>
          );
        }

        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: index === 0 ? "primary" : "secondary" })}
          >
            <Icon aria-hidden />
            {link.label}
            <ArrowUpRight className={nudge.out} aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        );
      })}
    </div>
  );
}
