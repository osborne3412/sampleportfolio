"use client";

import { useEffect, useRef } from "react";

const STEP = 150; // ms between blocks as a trail grows
const HOLD = 1100; // ms a trail block stays lit before it fades
const CURSOR_HOLD = 260; // same, behind the cursor
const PAUSE = 1400; // ms between trails
const RESUME_AFTER = 900; // ms after the cursor leaves
const LENGTH = { min: 7, max: 12 }; // blocks per trail
const SAMPLE = 8; // px between checks along a cursor stroke, so fast moves leave no gaps

type Block = [column: number, row: number];

/**
 * Hero backdrop. Trails of blocks climb across the grid one at a time; while a
 * mouse is over the hero the trail follows the cursor instead. Block size,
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
    let head: HTMLElement | null = null; // brightest block, at the front of the trail
    let current: HTMLElement | null = null; // block under the cursor
    let last: { x: number; y: number } | null = null;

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
      head?.removeAttribute("data-head");
      head = cell;
      cell.dataset.lit = "";
      cell.dataset.head = "";
    }

    function fadeAfter(cell: HTMLElement, delay: number) {
      window.clearTimeout(holds.get(cell));
      holds.set(cell, window.setTimeout(() => fade(cell), delay));
    }

    function fade(cell: HTMLElement) {
      window.clearTimeout(holds.get(cell));
      holds.delete(cell);
      delete cell.dataset.lit;
      delete cell.dataset.head;
    }

    function fadeAll() {
      cells.forEach(fade);
    }

    /** Blocks that don't touch the copy, so trails never run behind the text. */
    function clearBlocks() {
      const box = grid!.getBoundingClientRect();
      const copy = [...hero!.querySelectorAll("[data-hero-copy]")].map((el) => el.getBoundingClientRect());
      const blocks = new Map<string, Block>();
      for (let column = 0; (column + 0.5) * width < box.width; column++) {
        for (let row = 0; (row + 0.5) * height < box.height; row++) {
          const x = box.left + column * width;
          const y = box.top + row * height;
          if (!copy.some((c) => x < c.right && x + width > c.left && y < c.bottom && y + height > c.top)) {
            blocks.set(`${column}:${row}`, [column, row]);
          }
        }
      }
      return blocks;
    }

    /** A random staircase: mostly diagonal, with the odd straight step. */
    function randomTrail() {
      const blocks = clearBlocks();
      const starts = [...blocks.values()];
      const length = LENGTH.min + Math.floor(Math.random() * (LENGTH.max - LENGTH.min + 1));
      let best: Block[] = [];
      for (let attempt = 0; attempt < 40 && best.length < length && starts.length > 0; attempt++) {
        const dx = Math.random() < 0.5 ? 1 : -1;
        const dy = Math.random() < 0.7 ? -1 : 1;
        const trail: Block[] = [starts[Math.floor(Math.random() * starts.length)]];
        let straight = false;
        while (trail.length < length) {
          const [column, row] = trail[trail.length - 1];
          const moves: Block[] = [[dx, dy]];
          if (!straight && Math.random() > 0.85) moves.unshift(Math.random() < 0.5 ? [dx, 0] : [0, dy]);
          // Phones have too few free rows for a full diagonal, so let the trail run along them.
          if (attempt >= 30) moves.push([dx, 0], [0, dy]);
          const next = moves.map(([x, y]) => blocks.get(`${column + x}:${row + y}`)).find(Boolean);
          if (!next) break;
          straight = next[0] === column || next[1] === row;
          trail.push(next);
        }
        if (trail.length > best.length) best = trail;
      }
      return best;
    }

    function grow(trail: Block[], index = 0) {
      if (index === trail.length) return schedule(PAUSE);
      const cell = cellAt(...trail[index]);
      light(cell);
      fadeAfter(cell, HOLD);
      timer = window.setTimeout(() => grow(trail, index + 1), STEP);
    }

    function schedule(delay: number) {
      window.clearTimeout(timer);
      if (reduced.matches) return;
      timer = window.setTimeout(() => {
        if (visible && !document.hidden) grow(randomTrail());
        else schedule(PAUSE);
      }, delay);
    }

    function start() {
      window.clearTimeout(timer);
      fadeAll();
      // Reduced motion: one trail, already drawn, that stays put.
      if (reduced.matches) randomTrail().forEach((block) => light(cellAt(...block)));
      else schedule(500);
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
        if (current) fadeAfter(current, CURSOR_HOLD);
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
      head = null;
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
