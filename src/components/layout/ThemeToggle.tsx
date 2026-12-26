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
        "group/theme inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition duration-200 ease-out hover:bg-elevated hover:text-fg active:scale-95",
        className,
      )}
    >
      <Sun className="hidden size-4 transition-transform duration-300 ease-out group-hover/theme:rotate-90 dark:block" aria-hidden />
      <Moon className="size-4 transition-transform duration-300 ease-out group-hover/theme:-rotate-12 dark:hidden" aria-hidden />
    </button>
  );
}
