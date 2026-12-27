"use client";

import { useEffect, useRef } from "react";

const RANDOM_EVERY = 1300; // ms between random blocks
const RANDOM_HOLD = 1500; // ms a random block stays lit
const RESUME_AFTER = 900; // ms after the cursor leaves
const SAMPLE = 12; // px between checks along a cursor stroke, so fast moves leave no gaps

/**
 * Hero backdrop. Blocks light up one after another; while a mouse is over the
 * hero they follow the cursor instead and fade out behind it. Block size,
 * colours and fade times live in globals.css (.pixel-grid).
 */
export function PixelGrid() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    const hero = grid?.parentElement;
    if (!grid || !hero) return;

    const cells = new Map<string, HTMLElement>();
    const holds = new Map<HTMLElement, number>();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1;
    let height = 1;
    let visible = true;
    let timer = 0;
    let current: HTMLElement | null = null;
    let last: { x: number; y: number } | null = null;
    let previous = "";

    function cellAt(column: number, row: number) {
      const key = `${column}:${row}`;
      let cell = cells.get(key);
      if (!cell) {
        cell = document.createElement("span");
        cell.className = "pixel";
        cell.style.left = `${column * width}px`;
        cell.style.top = `${row * height}px`;
        grid!.append(cell);
        void cell.offsetWidth; // commit the unlit state so the first fade-in runs
        cells.set(key, cell);
      }
      return cell;
    }

    function light(cell: HTMLElement) {
      window.clearTimeout(holds.get(cell));
      cell.dataset.lit = "";
    }

    function fade(cell: HTMLElement) {
      window.clearTimeout(holds.get(cell));
      holds.delete(cell);
      delete cell.dataset.lit;
    }

    function fadeAll() {
      cells.forEach(fade);
    }

    /** Whole blocks clear of the copy, or any block where the copy leaves too little room. */
    function candidates() {
      const box = grid!.getBoundingClientRect();
      const copy = [...hero!.querySelectorAll("[data-hero-copy]")].map((el) => el.getBoundingClientRect());
      const all: [number, number][] = [];
      const clear: [number, number][] = [];
      for (let column = 0; (column + 1) * width <= box.width; column++) {
        for (let row = 0; (row + 1) * height <= box.height; row++) {
          const x = box.left + column * width;
          const y = box.top + row * height;
          all.push([column, row]);
          if (!copy.some((c) => x < c.right && x + width > c.left && y < c.bottom && y + height > c.top)) {
            clear.push([column, row]);
          }
        }
      }
      return clear.length >= 6 ? clear : all;
    }

    function lightRandom() {
      const options = candidates().filter(([column, row]) => `${column}:${row}` !== previous);
      if (options.length === 0) return;
      const [column, row] = options[Math.floor(Math.random() * options.length)];
      previous = `${column}:${row}`;
      const cell = cellAt(column, row);
      light(cell);
      if (!reduced.matches) holds.set(cell, window.setTimeout(() => fade(cell), RANDOM_HOLD));
    }

    function schedule(delay: number) {
      window.clearTimeout(timer);
      if (reduced.matches) return;
      timer = window.setTimeout(() => {
        if (visible && !document.hidden) lightRandom();
        schedule(RANDOM_EVERY);
      }, delay);
    }

    function start() {
      window.clearTimeout(timer);
      fadeAll();
      if (reduced.matches) {
        // No motion: two blocks stay lit.
        lightRandom();
        lightRandom();
      } else {
        schedule(600);
      }
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || reduced.matches) return;
      const box = grid!.getBoundingClientRect();
      const to = { x: event.clientX - box.left, y: event.clientY - box.top };
      if (!last) {
        window.clearTimeout(timer);
        fadeAll();
      }
      const from = last ?? to;
      const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / SAMPLE));
      for (let step = 1; step <= steps; step++) {
        const x = from.x + ((to.x - from.x) * step) / steps;
        const y = from.y + ((to.y - from.y) * step) / steps;
        const cell = cellAt(Math.floor(x / width), Math.floor(y / height));
        if (cell === current) continue;
        light(cell);
        if (current) {
          // Let a block the cursor raced through become visible before it fades.
          const passed = current;
          holds.set(passed, window.setTimeout(() => fade(passed), 120));
        }
        current = cell;
      }
      last = to;
    }

    function onLeave() {
      if (!last) return;
      if (current) fade(current);
      current = null;
      last = null;
      schedule(RESUME_AFTER);
    }

    function clear() {
      holds.forEach((id) => window.clearTimeout(id));
      holds.clear();
      cells.forEach((cell) => cell.remove());
      cells.clear();
      current = null;
      last = null;
    }

    const resize = new ResizeObserver(() => {
      const style = getComputedStyle(grid);
      width = parseFloat(style.getPropertyValue("--pixel-w"));
      height = parseFloat(style.getPropertyValue("--pixel-h"));
      clear();
      start();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });

    resize.observe(grid);
    seen.observe(grid);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    reduced.addEventListener("change", start);
    return () => {
      window.clearTimeout(timer);
      resize.disconnect();
      seen.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      reduced.removeEventListener("change", start);
      clear();
    };
  }, []);

  return <div ref={ref} aria-hidden className="pixel-grid pointer-events-none absolute inset-0 overflow-hidden" />;
}
