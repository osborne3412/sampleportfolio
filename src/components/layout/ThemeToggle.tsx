"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect } from "react";
import { cn } from "@/lib/utils";

export const THEME_STORAGE_KEY = "theme";

/**
 * The initial theme is applied before first paint by the inline script in
 * app/layout.tsx. This button flips `data-theme` on <html> and persists it.
 * Icons swap purely via CSS, so there's no hydration mismatch.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // Re-apply after React's dev-mode remount resets <html> attributes (no-op in production).
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light" || stored === "dark") {
        document.documentElement.setAttribute("data-theme", stored);
      }
    } catch {}
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-elevated hover:text-fg",
        className,
      )}
    >
      <Sun className="hidden size-4 dark:block" aria-hidden />
      <Moon className="size-4 dark:hidden" aria-hidden />
    </button>
  );
}
