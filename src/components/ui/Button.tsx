import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "secondary" | "linkedin";
type Size = "sm" | "md" | "lg" | "icon";

// Adapted from AlignUI's FancyButton (MIT, © 2024 Doğukan Çavuş):
// github.com/alignui/alignui-nextjs-typescript-starter
const base =
  "group/btn relative isolate inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium transition duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  // A sheen sits between the fill and the label, and strengthens on hover.
  primary:
    "bg-fg text-canvas shadow-primary after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] after:bg-(image:--sheen) after:opacity-[.16] after:transition-opacity after:duration-200 after:ease-out hover:after:opacity-[.3]",
  // Raised at rest; settles flat into the page on hover.
  secondary: "bg-surface text-muted shadow-secondary hover:bg-elevated hover:text-fg hover:shadow-none",
  // Secondary at rest, LinkedIn's brand blue on hover.
  linkedin: "bg-surface text-muted shadow-secondary hover:bg-[#0a66c2] hover:text-white hover:shadow-none",
};

const sizes: Record<Size, string> = {
  sm: "h-8 rounded-lg px-3 text-[13px]",
  md: "h-10 rounded-[10px] px-4 text-sm",
  lg: "h-11 rounded-[11px] px-4 text-sm",
  icon: "size-10 rounded-[10px]",
};

/** Icon nudges on button hover, in the direction the icon points. */
export const nudge = {
  right: "transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5",
  left: "transition-transform duration-200 ease-out group-hover/btn:-translate-x-0.5",
  down: "transition-transform duration-200 ease-out group-hover/btn:translate-y-0.5",
  out: "transition-transform duration-200 ease-out group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/**
 * Renders a Next <Link> for internal routes and a plain <a> for external
 * URLs, files (PDF) and in-page anchors.
 */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });

  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  if (href.startsWith("#") || /\.[a-z0-9]+$/i.test(href)) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
