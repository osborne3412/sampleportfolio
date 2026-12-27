import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ui, type CaseStudy } from "@/data/portfolio";

export function NextProject({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group flex flex-col gap-3 rounded-[20px] bg-surface p-6 shadow-card transition-shadow duration-300 ease-out hover:shadow-card-hover sm:flex-row sm:items-center sm:justify-between sm:p-8"
    >
      <div>
        <p className="label-caps text-subtle">{ui.nextCaseStudy}</p>
        <p className="mt-2 font-title text-[20px] font-semibold tracking-[-0.02em] text-fg sm:text-[24px]">
          {study.title}
        </p>
        <p className="mt-1 text-[14px] text-muted">{study.badge}</p>
      </div>
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-surface text-muted shadow-secondary transition duration-200 ease-out group-hover:bg-accent group-hover:text-accent-fg">
        <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}
