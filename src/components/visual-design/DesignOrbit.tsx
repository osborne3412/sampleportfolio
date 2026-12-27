"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { carousel, visualDesigns, type VisualDesign } from "@/data/portfolio";
import { buttonClasses, nudge } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";

const TAU = Math.PI * 2;
const FRAME_RATIO = 3 / 2;
const LAP_SECONDS = 44;
const TILT = { x: -28, y: 38 }; // isometric pose, in degrees
const WIDE_MS = 1500; // time on the full design before zooming
const FOCUS_MS = 3500; // 1.8s camera move + time to look

type Focus = VisualDesign["focus"][number];
/** Which card is flat. Pinned cards also come to the centre and stay there. */
type Open = { index: number; pinned: boolean } | null;

const count = visualDesigns.length;
const step = TAU / count;
const wrap = (index: number) => (index + count) % count;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Camera transform that centres a detail without showing past the image edge. */
function cameraTransform({ width, height }: VisualDesign, focus: Focus | null) {
  if (!focus) return "translate(0%, 0%) scale(1)";
  const ratio = width / height;
  // The image covers a 3:2 frame, so one axis is slightly cropped.
  const x = 0.5 + (focus.x / width - 0.5) * Math.max(1, ratio / FRAME_RATIO);
  const y = 0.5 + (focus.y / height - 0.5) * Math.max(1, FRAME_RATIO / ratio);
  const shift = (at: number) => (clamp(0.5 - at * focus.zoom, 1 - focus.zoom, 0) * 100).toFixed(2);
  return `translate(${shift(x)}%, ${shift(y)}%) scale(${focus.zoom})`;
}

/** Sizes for the current stage. Cards are laid out at full size and scaled down, so they stay sharp. */
function measure(width: number, height: number) {
  const card = Math.min(width - 32, 780, (height - 24) * 1.45);
  const orbitCard = clamp(width * 0.3, 168, 340);
  return {
    width,
    height,
    card,
    cardHeight: card * 0.7,
    small: orbitCard / card,
    hover: Math.min(1, (orbitCard * 1.65) / card),
    radiusX: Math.min(430, width / 2 - orbitCard * 0.42 - 12),
    radiusY: (height - orbitCard * 0.89) / 2 - 12,
  };
}

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Glass cards travelling round an isometric ring. Pointing at one stops the
 * ring and turns that card flat; clicking brings it to the centre. While flat,
 * a slow camera loops through random details of the design.
 */
export function DesignOrbit() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  // Animation state lives outside React: it changes every frame.
  const sim = useRef({
    angle: Math.PI / 2,
    speed: 0,
    flat: visualDesigns.map(() => 0),
    centred: visualDesigns.map(() => 0),
  });
  const drag = useRef({ x: 0, startX: 0, down: false, moved: false });

  const [open, setOpen] = useState<Open>(null);
  const [front, setFront] = useState(0);
  const [focus, setFocus] = useState<Focus | null>(null);
  const [inView, setInView] = useState(false);
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => false,
  );
  const playing = choice ? choice === "play" : !reducedMotion;
  const openIndex = open?.index ?? null;

  function change(next: Open) {
    if (next?.index !== openIndex) setFocus(null);
    setOpen(next);
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);

  // The ring.
  useEffect(() => {
    if (!inView) return;
    const s = sim.current;
    const node = stage.current!;
    let size = measure(node.clientWidth, node.clientHeight);
    let last = performance.now();
    let frame = 0;

    function applySize() {
      size = measure(node.clientWidth, node.clientHeight);
      node.style.setProperty("--card", `${size.card}px`);
      Object.assign(ring.current!.style, {
        width: `${size.radiusX * 2}px`,
        height: `${size.radiusY * 2}px`,
        marginTop: `${size.card * size.small * 0.3}px`,
      });
    }
    applySize();
    const resize = new ResizeObserver(applySize);
    resize.observe(node);

    function tick(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const ease = (rate: number) => (reducedMotion ? 1 : 1 - Math.exp(-rate * dt));

      if (!drag.current.moved) {
        const cruise = playing && !open ? TAU / LAP_SECONDS : 0;
        s.speed = mix(s.speed, cruise, ease(cruise ? 3 : 12));
        s.angle += s.speed * dt;
        if (open?.pinned) {
          // Turn the ring the short way until the pinned card's slot is in front.
          const away = Math.PI / 2 + open.index * step - s.angle;
          s.angle += Math.atan2(Math.sin(away), Math.cos(away)) * ease(4);
        }
      }

      let nearest = 0;
      let nearestDepth = -2;
      cards.current.forEach((card, i) => {
        if (!card) return;
        const isOpen = open?.index === i;
        s.flat[i] = mix(s.flat[i], isOpen ? 1 : 0, ease(8));
        s.centred[i] = mix(s.centred[i], isOpen && open.pinned ? 1 : 0, ease(6));
        const flat = s.flat[i];
        const centred = s.centred[i];

        const a = s.angle - i * step;
        const depth = Math.sin(a); // 1 in front, -1 at the back
        if (depth > nearestDepth) [nearest, nearestDepth] = [i, depth];

        const scale = mix(mix(size.small, size.hover, flat), 1, centred);
        // Keep a flat card fully inside the stage.
        const roomX = Math.max(0, (size.width - size.card * scale) / 2 - 8);
        const roomY = Math.max(0, (size.height - size.cardHeight * scale) / 2 - 8);
        const orbitX = Math.cos(a) * size.radiusX;
        const orbitY = depth * size.radiusY;
        const x = mix(mix(orbitX, clamp(orbitX, -roomX, roomX), flat), 0, centred);
        const y = mix(mix(orbitY, clamp(orbitY, -roomY, roomY), flat), 0, centred);

        card.style.transform =
          `translate(-50%, -50%) translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${scale.toFixed(4)}) ` +
          `rotateX(${(TILT.x * (1 - flat)).toFixed(2)}deg) rotateY(${(TILT.y * (1 - flat)).toFixed(2)}deg)`;
        card.style.zIndex = String(Math.round((depth + 1) * 50) + (flat > 0.15 ? 200 : 0) + (isOpen ? 200 : 0));
        card.style.setProperty("--edge", (1 - flat).toFixed(3));
        card.style.setProperty("--glint", (Math.cos(a) * 0.5 + 0.5).toFixed(3));
        card.style.setProperty("--dim", ((1 - flat) * (open ? 0.6 : (1 - depth) * 0.22)).toFixed(3));
      });
      setFront(nearest);
      node.dataset.ready = "";
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [inView, open, playing, reducedMotion]);

  // The camera inside the flat card.
  useEffect(() => {
    if (openIndex === null || !playing || !inView) return;
    let timer: ReturnType<typeof setTimeout>;
    let queue: (Focus | null)[] = [];
    function film() {
      if (!queue.length) queue = [...shuffle(visualDesigns[openIndex!].focus).slice(0, 3), null];
      setFocus(queue.shift()!);
      timer = setTimeout(film, FOCUS_MS);
    }
    timer = setTimeout(film, WIDE_MS);
    return () => clearTimeout(timer);
  }, [openIndex, playing, inView]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, startX: event.clientX, down: true, moved: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d.down) return;
    if (!d.moved && Math.abs(event.clientX - d.startX) > 8) {
      d.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      change(null);
    }
    if (!d.moved) return;
    const turn = (d.x - event.clientX) / (stage.current!.clientWidth * 0.3);
    sim.current.angle += turn;
    sim.current.speed = clamp(turn * 40, -4, 4);
    d.x = event.clientX;
  }

  function endDrag() {
    const wasDrag = drag.current.moved;
    drag.current.down = false;
    // Let the click that follows a drag see it, then forget it.
    if (wasDrag) setTimeout(() => (drag.current.moved = false));
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") change(null);
  }

  const shown = openIndex ?? front;
  const current = visualDesigns[shown];
  const go = (by: number) => change({ index: wrap(shown + by), pinned: true });

  return (
    <div role="region" aria-label={carousel.label} onKeyDown={onKeyDown}>
      <div
        ref={stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={(event) => {
          if (!drag.current.moved && !(event.target as Element).closest("button")) change(null);
        }}
        className="group/stage relative mx-auto h-[clamp(400px,52vw,640px)] max-w-[1280px] touch-pan-y select-none"
      >
        <div aria-hidden className="orbit-glow pointer-events-none absolute inset-0" />
        <div
          ref={ring}
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-border-strong"
        />
        {visualDesigns.map((design, index) => (
          <button
            key={design.src}
            type="button"
            ref={(node) => {
              cards.current[index] = node;
            }}
            aria-label={`${design.title}: ${design.description}`}
            aria-pressed={open?.index === index && open.pinned}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && !drag.current.down && !open?.pinned) change({ index, pinned: false });
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse" && open?.index === index && !open.pinned) change(null);
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) change({ index, pinned: true });
            }}
            onClick={() => {
              if (drag.current.moved) return;
              change(open?.index === index && open.pinned ? null : { index, pinned: true });
            }}
            className="glass-card absolute left-1/2 top-1/2 w-(--card) cursor-pointer opacity-0 transition-opacity duration-500 group-data-ready/stage:opacity-100"
          >
            <span className="relative block aspect-[3/2] overflow-hidden rounded-[calc(var(--card)*0.018)]">
              <span
                className="absolute inset-0 block origin-top-left transition-transform duration-[1800ms] ease-[cubic-bezier(0.6,0,0.2,1)]"
                data-camera={openIndex === index ? "" : undefined}
                style={{ transform: cameraTransform(design, openIndex === index ? focus : null) }}
              >
                <Image src={design.src} alt={design.alt} fill sizes="780px" draggable={false} className="object-cover" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <Container>
        <div className="mx-auto mt-6 flex max-w-[820px] items-start justify-between gap-5">
          <div aria-live={open?.pinned ? "polite" : "off"} className="min-w-0">
            <p className="font-title text-[16px] font-medium text-fg">{current.title}</p>
            <p className="mt-0.5 text-[14px] text-muted">{current.description}</p>
            <p className="label-caps mt-2 text-subtle">{current.kind}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Control
              label={playing ? carousel.pause : carousel.play}
              onClick={() => {
                setChoice(playing ? "pause" : "play");
                change(null);
              }}
            >
              {playing ? <Pause /> : <Play />}
            </Control>
            <Control label={carousel.previous} onClick={() => go(-1)}>
              <ArrowLeft className={nudge.left} />
            </Control>
            <Control label={carousel.next} onClick={() => go(1)}>
              <ArrowRight className={nudge.right} />
            </Control>
          </div>
        </div>
      </Container>
    </div>
  );
}

function Control({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={buttonClasses({ variant: "secondary", size: "icon" })}
    >
      {children}
    </button>
  );
}
