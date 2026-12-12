import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { ui, type Media } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/**
 * 16:9 media slot. Renders the real image once `media.src` is set in
 * portfolio.ts; until then, a labelled "drop it here" frame.
 */
export function MediaFrame({
  media,
  priority = false,
  sizes = "(min-width: 1024px) 1080px, 100vw",
  className,
}: {
  media: Media;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  if (media.src) {
    return (
      <div className={cn("relative aspect-video overflow-hidden bg-elevated", className)}>
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder: ${media.placeholder}`}
      className={cn(
        "relative flex aspect-video items-center justify-center overflow-hidden bg-elevated/70",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 bg-grid" />
      {/* Figma-style frame corners */}
      <span aria-hidden className="absolute left-3 top-3 size-2.5 border-l border-t border-border-strong" />
      <span aria-hidden className="absolute right-3 top-3 size-2.5 border-r border-t border-border-strong" />
      <span aria-hidden className="absolute bottom-3 left-3 size-2.5 border-b border-l border-border-strong" />
      <span aria-hidden className="absolute bottom-3 right-3 size-2.5 border-b border-r border-border-strong" />

      <div className="relative flex max-w-[80%] flex-col items-center gap-2 text-center">
        <span className="flex size-8 items-center justify-center rounded-md border border-border-strong bg-surface text-subtle">
          <ImagePlus className="size-4" aria-hidden />
        </span>
        <p className="label-mono text-[10px] text-subtle">{ui.placeholderPrefix} · {media.hint ?? "1600 × 900"}</p>
        <p className="text-[13px] leading-snug text-muted text-balance">{media.placeholder}</p>
      </div>
    </div>
  );
}
