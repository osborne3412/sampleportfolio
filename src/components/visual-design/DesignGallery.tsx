"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gallery, sections } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { scenes } from "./scenes";

/** Card footprint: stacked on phones, two columns on tablets, a six-column bento on desktop. */
const spans = {
  orders: "h-[330px] sm:col-span-2 sm:h-[440px] lg:col-span-4 lg:row-span-2",
  menu: "h-[600px] lg:col-span-2 lg:row-span-3",
  scan: "h-[600px] lg:col-span-2 lg:row-span-3",
  lending: "h-[600px] lg:col-span-2 lg:row-span-3",
  email: "h-[430px] sm:h-[600px] lg:col-span-2 lg:row-span-2",
  sales: "h-[430px] sm:col-span-2 lg:col-span-2 lg:row-span-2",
  invest: "h-[430px] sm:col-span-2 lg:col-span-4 lg:row-span-2",
};

export function DesignGallery() {
  const listRef = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  // Only cards on screen animate.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-visible", entry.isIntersecting)),
      { threshold: 0.15 },
    );
    listRef.current?.querySelectorAll("li").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <Container>
      <SectionHeading
        id="visual-title"
        {...sections.visual}
        aside={
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className={buttonClasses({ variant: "secondary", size: "sm", className: "motion-reduce:hidden" })}
          >
            {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
            {paused ? gallery.play : gallery.pause}
          </button>
        }
      />
      <ul
        ref={listRef}
        data-paused={paused || undefined}
        className="design-gallery grid gap-5 sm:grid-cols-2 lg:auto-rows-[210px] lg:grid-cols-6"
      >
        {gallery.designs.map(({ id, title, kind, alt }) => {
          const Scene = scenes[id];
          return (
            <li key={id} className={cn("glass-tile flex min-w-0 flex-col lg:h-auto", spans[id])}>
              <div role="img" aria-label={alt} className={`scene scene-${id} flex-1`}>
                <Scene />
              </div>
              <div className="flex items-baseline justify-between gap-3 px-2 pb-1 pt-2.5">
                <h3 className="truncate text-[14px] font-medium text-fg">{title}</h3>
                <p className="shrink-0 text-[12px] text-muted">{kind}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
