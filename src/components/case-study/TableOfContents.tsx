"use client";

import { ui } from "@/data/portfolio";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

export function TableOfContents({ items }: { items: { id: string; title: string }[] }) {
  const active = useActiveSection(items.map((item) => item.id)) ?? items[0]?.id;

  return (
    <nav aria-label={ui.onThisPage} className="sticky top-24">
      <p className="label-caps mb-4 text-subtle">{ui.onThisPage}</p>
      <ol className="space-y-0.5 border-l border-border">
        {items.map((item, index) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px flex gap-2.5 border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors",
                  isActive
                    ? "border-fg text-fg"
                    : "border-transparent text-subtle hover:border-border-strong hover:text-muted",
                )}
              >
                <span className="tabular-nums text-[11px] leading-[19px] opacity-70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
