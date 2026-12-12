import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ui, type CaseStudy } from "@/data/portfolio";

export function NextProject({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group flex flex-col gap-3 rounded-[10px] border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-8"
    >
      <div>
        <p className="label-mono text-subtle">{ui.nextCaseStudy}</p>
        <p className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-fg sm:text-[24px]">
          {study.title}
        </p>
        <p className="mt-1 text-[14px] text-muted">{study.badge}</p>
      </div>
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border-strong text-fg transition-transform duration-200 group-hover:translate-x-1">
        <ArrowRight className="size-4" aria-hidden />
      </span>
    </Link>
  );
}
