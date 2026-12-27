"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navCta, navItems, site } from "@/data/portfolio";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { StatusDot } from "@/components/ui/primitives";
import { ThemeToggle } from "./ThemeToggle";

const SECTION_IDS = [...navItems.map((item) => item.section), "articles", "contact"];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(SECTION_IDS, isHome);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-canvas/80 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70">
      <nav aria-label="Primary" className="mx-auto flex h-14 w-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: wordmark + availability */}
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            onClick={close}
            className="rounded font-title text-[15px] font-semibold tracking-[-0.02em] text-fg"
          >
            {site.name}
          </Link>
          <span
            className="inline-flex h-6 items-center gap-2 rounded-full border border-border bg-surface px-2.5 text-[11px] font-medium text-muted"
            title={site.availability.label}
          >
            <StatusDot />
            <span className="lg:hidden">{site.availability.short}</span>
            <span className="hidden lg:inline">{site.availability.label}</span>
          </span>
        </div>

        {/* Right: desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.section;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative whitespace-nowrap rounded-md px-2 py-1.5 text-[13px] lg:px-3 transition-colors hover:text-fg",
                      isActive ? "text-fg" : "text-muted",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-2 -bottom-[13px] h-px bg-fg transition-opacity duration-200 lg:inset-x-3",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] text-muted transition-colors hover:text-fg"
              >
                <GitHubIcon className="size-3.5" />
                GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <ThemeToggle className="ml-1" />
          <Link href={navCta.href} className={buttonClasses({ size: "sm", className: "ml-2" })}>
            {navCta.label}
          </Link>
        </div>

        {/* Right: mobile controls */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-8 items-center justify-center rounded-md text-fg transition-colors hover:bg-elevated"
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-border bg-canvas md:hidden"
      >
        <ul className="mx-auto flex max-w-[1120px] flex-col px-5 py-3 sm:px-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                className="flex h-11 items-center border-b border-border text-[15px] text-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={site.social.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="flex h-11 items-center justify-between border-b border-border text-[15px] text-fg"
            >
              <span className="inline-flex items-center gap-2">
                <GitHubIcon className="size-4" /> GitHub
              </span>
              <ArrowUpRight className="size-4 text-subtle" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
          <li className="pt-3">
            <Link
              href={navCta.href}
              onClick={close}
              className={buttonClasses({ className: "w-full" })}
            >
              {navCta.label}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
