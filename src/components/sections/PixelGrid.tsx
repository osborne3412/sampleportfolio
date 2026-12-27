"use client";

import { useEffect, useRef } from "react";

const STEP = 110; // ms between blocks as a pattern draws
const HOLD = 1000; // ms a finished pattern stays before it fades
const TRAIL_HOLD = 1100; // ms a trail block stays lit, so the tail fades while the front moves
const CURSOR_HOLD = 260; // same, behind the cursor
const PAUSE = 1300; // ms between patterns
const RESUME_AFTER = 900; // ms after the cursor leaves
const SAMPLE = 8; // px between checks along a cursor stroke, so fast moves leave no gaps
const ZONES = { columns: 4, rows: 3 }; // every zone gets a turn before any repeats

/** Drawn left to right. Add a shape by sketching it here. */
const SHAPES = [
  [".##.##.", "#..#..#", "#.....#", ".#...#.", "..#.#..", "...#..."], // heart
  ["......#", ".....#.", "#...#..", ".#.#...", "..#...."], // tick
  ["..#..", ".#.#.", "#...#", ".#.#.", "..#.."], // diamond
  ["..#...#..", ".#.....#.", "#.......#", ".#.....#.", "..#...#.."], // code brackets
  ["#....", "##...", "#.#..", "#..#.", "#.###", "##...", "#...."], // cursor
  ["..#..", "..#..", "#####", "..#..", "..#.."], // plus
  ["####", "#..#", "#..#", "####"], // frame
  ["...#...", "....#..", "#######", "....#..", "...#..."], // arrow
  [".#...#.", ".......", "#.....#", ".#...#.", "..###.."], // smile
  [".#...#...", "#.#.#.#.#", "...#...#."], // wave
];

type Block = [column: number, row: number];

const random = (max: number) => Math.floor(Math.random() * max);

function shape(): Block[] {
  const rows = SHAPES[random(SHAPES.length)];
  const blocks = rows.flatMap((line, row) => [...line].flatMap((mark, column): Block[] => (mark === "#" ? [[column, row]] : [])));
  return blocks.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}

/** A staircase: mostly diagonal, with the odd straight step. */
function trail(): Block[] {
  const dx = Math.random() < 0.5 ? 1 : -1;
  const dy = Math.random() < 0.5 ? 1 : -1;
  const blocks: Block[] = [[0, 0]];
  for (let left = 6 + random(4); left > 0; left--) {
    const [column, row] = blocks[blocks.length - 1];
    const roll = Math.random();
    blocks.push([column + (roll > 0.92 ? 0 : dx), row + (roll < 0.08 ? 0 : dy)]);
  }
  return blocks;
}

/**
 * Hero backdrop. Trails and small shapes draw themselves one at a time, spread
 * evenly over the hero; while a mouse is over it, a trail follows the cursor
 * instead. Block size, colours and fade times are in globals.css (.pixel-grid).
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
    let edges = { x: [0, 1], y: [0, 1] }; // whole-pixel block edges, first to last
    let copy: DOMRect[] = [];
    let zones: number[] = [];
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
        const [left, right] = [edges.x[column], edges.x[column + 1]];
        const [top, bottom] = [edges.y[row], edges.y[row + 1]];
        cell.style.cssText = `left:${left}px;top:${top}px;width:${right - left + 1}px;height:${bottom - top + 1}px`;
        const box = grid!.getBoundingClientRect();
        const behindCopy = copy.some(
          (c) => box.left + left < c.right && box.left + right > c.left && box.top + top < c.bottom && box.top + bottom > c.top,
        );
        if (behindCopy) cell.dataset.soft = "";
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

    /** A trail or shape, placed so its centre lands in the next zone and all of it fits. */
    function nextPattern() {
      const isTrail = Math.random() < 0.45;
      const blocks = isTrail ? trail() : shape();
      if (zones.length === 0) {
        zones = Array.from({ length: ZONES.columns * ZONES.rows }, (_, index) => index).sort(() => Math.random() - 0.5);
      }
      const zone = zones.pop()!;
      const place = (axis: 0 | 1, slot: number, slots: number, total: number) => {
        const values = blocks.map((block) => block[axis]);
        const low = Math.min(...values);
        const size = Math.max(...values) - low + 1;
        const start = Math.round(((slot + Math.random()) / slots) * total - size / 2);
        return Math.max(0, Math.min(total - size, start)) - low;
      };
      const columns = edges.x.length - 1;
      const rows = edges.y.length - 1;
      const x = place(0, zone % ZONES.columns, ZONES.columns, columns);
      const y = place(1, Math.floor(zone / ZONES.columns), ZONES.rows, rows);
      const placed = blocks
        .map(([column, row]): Block => [column + x, row + y])
        .filter(([column, row]) => column >= 0 && row >= 0 && column < columns && row < rows);
      return { blocks: placed, hold: isTrail ? TRAIL_HOLD : placed.length * STEP + HOLD };
    }

    function draw({ blocks, hold }: ReturnType<typeof nextPattern>, index = 0) {
      if (index === blocks.length) {
        head?.removeAttribute("data-head");
        return schedule(hold + PAUSE);
      }
      const cell = cellAt(...blocks[index]);
      light(cell);
      fadeAfter(cell, hold);
      timer = window.setTimeout(() => draw({ blocks, hold }, index + 1), STEP);
    }

    function schedule(delay: number) {
      window.clearTimeout(timer);
      if (reduced.matches) return;
      timer = window.setTimeout(() => {
        if (visible && !document.hidden) draw(nextPattern());
        else schedule(PAUSE);
      }, delay);
    }

    function start() {
      window.clearTimeout(timer);
      fadeAll();
      // Reduced motion: one pattern, already drawn, that stays put.
      if (reduced.matches) nextPattern().blocks.forEach((block) => light(cellAt(...block)));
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
        const column = edges.x.findLastIndex((edge) => edge <= x);
        const row = edges.y.findLastIndex((edge) => edge <= y);
        if (column < 0 || row < 0 || column > edges.x.length - 2 || row > edges.y.length - 2) continue;
        const cell = cellAt(column, row);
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

    /** Fits whole blocks to the hero, so no row or column is cut short. */
    function fit() {
      const style = getComputedStyle(grid!);
      const split = (length: number, target: number) => {
        const count = Math.max(1, Math.round(length / target));
        return Array.from({ length: count + 1 }, (_, index) => Math.round((index * length) / count));
      };
      const { clientWidth, clientHeight } = grid!;
      edges = {
        x: split(clientWidth, parseFloat(style.getPropertyValue("--pixel-w"))),
        y: split(clientHeight, parseFloat(style.getPropertyValue("--pixel-h"))),
      };
      copy = [...hero!.querySelectorAll("[data-hero-copy]")].map((el) => el.getBoundingClientRect());
      const line = (css: string) => {
        const el = document.createElement("span");
        el.className = "pixel-line";
        el.style.cssText = css;
        return el;
      };
      grid!.replaceChildren(
        ...edges.x.slice(1, -1).map((x) => line(`left:${x}px;top:0;width:1px;height:100%`)),
        ...edges.y.slice(1, -1).map((y) => line(`top:${y}px;left:0;height:1px;width:100%`)),
      );
    }

    const resize = new ResizeObserver(() => {
      clear();
      fit();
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
