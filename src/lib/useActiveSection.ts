"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-spy: returns the id of the last section whose top edge has crossed
 * a reading line 30% down the viewport. At the very bottom of the page the
 * last section wins, so short final sections still get highlighted.
 * Used by the navbar and the case-study table of contents.
 */
export function useActiveSection(ids: readonly string[], enabled = true) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled) return;
    const list = key.split("|");
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const present = list.filter((id) => document.getElementById(id));
      let current: string | null = null;

      for (const id of present) {
        const top = document.getElementById(id)!.getBoundingClientRect().top;
        if (top <= line) current = id;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && present.length) current = present[present.length - 1];

      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key, enabled]);

  return enabled ? active : null;
}
