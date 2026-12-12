import { Check, Quote } from "lucide-react";
import type { Block } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RichText } from "@/components/ui/RichText";

/** Renders one typed content block from a case-study section. */
export function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="max-w-[68ch] text-[16px] leading-[1.75] text-muted">
          <RichText text={block.text} />
        </p>
      );

    case "list":
      return (
        <ul className="max-w-[68ch] space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
              <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );

    case "cards":
      return (
        <div
          className={cn(
            "grid gap-px overflow-hidden rounded-[10px] border border-border bg-border",
            block.columns === 3 ? "md:grid-cols-3" : "sm:grid-cols-2",
          )}
        >
          {block.items.map((item) => (
            <div key={item.title} className="bg-surface p-5">
              {item.label ? <p className="label-mono mb-3 text-[10px] text-subtle">{item.label}</p> : null}
              <h3 className="text-[15px] font-semibold leading-snug tracking-[-0.01em] text-fg">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                <RichText text={item.text} />
              </p>
            </div>
          ))}
        </div>
      );

    case "steps":
      return (
        <ol className="relative space-y-0">
          {block.items.map((item, index) => (
            <li key={item.title} className="relative flex gap-5 pb-7 last:pb-0">
              {index < block.items.length - 1 ? (
                <span aria-hidden className="absolute left-[13px] top-8 bottom-1 w-px bg-border" />
              ) : null}
              <span className="relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface font-mono text-[11px] text-muted">
                {index + 1}
              </span>
              <div className="pt-0.5">
                <h3 className="text-[15px] font-semibold text-fg">{item.title}</h3>
                <p className="mt-1 max-w-[62ch] text-[14px] leading-relaxed text-muted">
                  <RichText text={item.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-[10px] border border-border">
          <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-elevated/60">
              <tr>
                {block.columns.map((column) => (
                  <th key={column} scope="col" className="label-mono px-4 py-3 text-[10px] font-normal text-subtle">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-border align-top">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-4 py-3.5 font-medium text-fg">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className={cn("px-4 py-3.5 leading-relaxed", i === row.length - 1 ? "text-fg" : "text-muted")}>
                        <RichText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "metrics":
      return (
        <dl
          className={cn(
            "grid gap-px overflow-hidden rounded-[10px] border border-border bg-border",
            block.items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3",
          )}
        >
          {block.items.map((item) => (
            <div key={item.label} className="flex flex-col gap-2 bg-surface p-5">
              <dt className="label-mono text-[10px] text-subtle">{item.label}</dt>
              <dd className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-fg">
                <RichText text={item.value} />
              </dd>
              {item.note ? <dd className="text-[12px] text-subtle">{item.note}</dd> : null}
            </div>
          ))}
        </dl>
      );

    case "callout":
      return (
        <aside className="rounded-[10px] border border-border bg-surface p-5 sm:p-6">
          <p className="label-mono mb-2 flex items-center gap-2 text-[10px] text-accent">
            <span aria-hidden className="h-px w-4 bg-accent" />
            {block.label}
          </p>
          <p className="max-w-[60ch] text-[17px] leading-relaxed tracking-[-0.01em] text-fg">
            <RichText text={block.text} />
          </p>
        </aside>
      );

    case "quote":
      return (
        <figure className="border-l-2 border-accent pl-5">
          <Quote className="mb-2 size-4 text-subtle" aria-hidden />
          <blockquote className="text-[17px] leading-relaxed text-fg">
            <RichText text={block.text} />
          </blockquote>
          <figcaption className="mt-2 font-mono text-[12px] text-subtle">
            <RichText text={block.source} />
          </figcaption>
        </figure>
      );

    case "media":
      return (
        <figure>
          <div className="overflow-hidden rounded-[10px] border border-border">
            <MediaFrame media={block.media} sizes="(min-width: 1024px) 780px, 100vw" />
          </div>
          {block.media.src ? (
            <figcaption className="mt-2 text-[13px] text-subtle">{block.media.alt}</figcaption>
          ) : null}
        </figure>
      );
  }
}
