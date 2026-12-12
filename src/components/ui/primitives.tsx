import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1120px] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

/** Monospace metadata chip used for tags and stack labels. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded border border-border bg-elevated/60 px-2 font-mono text-[11px] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Uppercase mono badge used on project cards and case-study headers. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "label-mono inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-2.5 py-1 text-[10px] text-muted",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

/** Small mono eyebrow above section titles. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("label-mono text-subtle", className)}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  aside,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Eyebrow className="mb-3 flex items-center gap-2">
          <span aria-hidden className="h-px w-5 bg-border-strong" />
          {eyebrow}
        </Eyebrow>
        <h2 id={id} className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-fg sm:text-[32px]">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}

/** Pulsing "live" dot. Pulse is disabled under prefers-reduced-motion. */
export function StatusDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative flex size-2", className)}>
      <span className="absolute inline-flex size-full rounded-full bg-positive motion-safe:animate-pulse-ring" />
      <span className="relative inline-flex size-2 rounded-full bg-positive" />
    </span>
  );
}
