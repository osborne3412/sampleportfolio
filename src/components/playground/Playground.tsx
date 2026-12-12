"use client";

import { Frame } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { playground, sections } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { FintechCard } from "./FintechCard";
import {
  accentTokens,
  densityTokens,
  viewStates,
  type AccentKey,
  type Density,
  type ViewState,
} from "./tokens";

const REFRESH_MS = 1100;

export function Playground() {
  const [density, setDensity] = useState<Density>("compact");
  const [accent, setAccent] = useState<AccentKey>("indigo");
  const [state, setState] = useState<ViewState>("data");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function clearTimer() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }

  function selectState(next: ViewState) {
    clearTimer();
    setState(next);
  }

  /** Simulates a real fetch: loading → data. Used by Refresh and Retry. */
  function refresh() {
    clearTimer();
    setState("loading");
    timer.current = setTimeout(() => setState("data"), REFRESH_MS);
  }

  const t = densityTokens[density];
  const a = accentTokens[accent];

  return (
    <section id="playground" aria-labelledby="playground-title" className="border-t border-border py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="playground-title"
          eyebrow={sections.playground.eyebrow}
          title={sections.playground.title}
          description={sections.playground.description}
        />

        <div className="grid overflow-hidden rounded-[10px] border border-border bg-surface lg:grid-cols-[300px_1fr]">
          {/* Controls */}
          <div className="flex flex-col gap-6 border-b border-border p-5 sm:p-6 lg:border-b-0 lg:border-r">
            <Segmented
              legend={playground.controls.density}
              name="pg-density"
              value={density}
              onChange={setDensity}
              options={(Object.keys(densityTokens) as Density[]).map((key) => ({
                value: key,
                label: densityTokens[key].label,
              }))}
            />

            <fieldset>
              <legend className="label-mono mb-2.5 text-subtle">{playground.controls.accent}</legend>
              <div className="grid grid-cols-2 gap-1.5">
                {(Object.keys(accentTokens) as AccentKey[]).map((key) => {
                  const token = accentTokens[key];
                  return (
                    <label
                      key={key}
                      style={{ "--sw-d": token.dark, "--sw-l": token.light } as CSSProperties}
                      className="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-border px-2.5 text-[12px] text-muted transition-colors hover:text-fg has-checked:border-border-strong has-checked:bg-elevated has-checked:text-fg has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent [--sw:var(--sw-d)] light:[--sw:var(--sw-l)]"
                    >
                      <input
                        type="radio"
                        name="pg-accent"
                        value={key}
                        checked={accent === key}
                        onChange={() => setAccent(key)}
                        className="sr-only"
                      />
                      <span aria-hidden className="size-3 rounded-full bg-[var(--sw)] ring-1 ring-inset ring-black/10" />
                      {token.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <Segmented
              legend={playground.controls.state}
              name="pg-state"
              value={state}
              onChange={selectState}
              options={viewStates}
            />

            {/* Live token readout */}
            <div className="rounded-md border border-border bg-canvas p-3.5 font-mono text-[11px] leading-[1.75]">
              <p className="text-subtle">{"// live props"}</p>
              <p>
                <span className="text-subtle">{"<"}</span>
                <span className="text-fg">{playground.componentName}</span>
              </p>
              <Prop name="density" value={density} />
              <Prop name="accent" value={accent} />
              <Prop name="state" value={state} />
              <p className="text-subtle">{"/>"}</p>

              <p className="mt-3 text-subtle">{"// resolved tokens"}</p>
              <TokenRow name="--card-pad" value={`${t.pad}px`} />
              <TokenRow name="--row-height" value={`${t.rowHeight}px`} />
              <TokenRow name="--cell-x" value={`${t.cellX}px`} />
              <TokenRow name="--font-size" value={`${t.fontSize}px`} />
              <TokenRow name="--radius" value={`${t.radius}px`} />
              <p className="flex justify-between gap-3">
                <span className="text-muted">--accent</span>
                <span key={accent} className="text-fg motion-safe:animate-fade-up">
                  <span className="light:hidden">{a.dark}</span>
                  <span className="hidden light:inline">{a.light}</span>
                </span>
              </p>
            </div>
          </div>

          {/* Canvas */}
          <div className="relative flex min-h-[500px] items-center justify-center bg-canvas/50 bg-dots px-4 pb-14 pt-16 sm:px-10">
            <p className="absolute left-4 top-4 flex items-center gap-1.5 font-mono text-[11px] text-subtle">
              <Frame className="size-3.5" aria-hidden />
              {playground.frameLabel}
            </p>
            <p className="absolute right-4 top-4 hidden font-mono text-[11px] text-subtle sm:block">
              {density === "compact" ? "Pro" : "Default"} mode
            </p>

            <div className="relative w-full max-w-[440px]">
              {/* Figma-style selection handles */}
              <SelectionHandles />
              <FintechCard density={density} accent={accent} state={state} onRefresh={refresh} />
              <p aria-hidden className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-accent px-1.5 py-0.5 font-mono text-[10px] text-accent-fg">
                Fill × Hug
              </p>
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {`Preview updated: ${t.label} density, ${a.label} accent, ${state} state.`}
        </p>
      </Container>
    </section>
  );
}

function SelectionHandles() {
  const handle = "absolute size-[7px] border border-accent bg-surface";
  return (
    <div aria-hidden className="pointer-events-none absolute -inset-[6px] rounded-[4px] border border-accent/60">
      <span className={cn(handle, "-left-[4px] -top-[4px]")} />
      <span className={cn(handle, "-right-[4px] -top-[4px]")} />
      <span className={cn(handle, "-bottom-[4px] -left-[4px]")} />
      <span className={cn(handle, "-bottom-[4px] -right-[4px]")} />
    </div>
  );
}

function Prop({ name, value }: { name: string; value: string }) {
  return (
    <p className="pl-3">
      <span className="text-muted">{name}</span>
      <span className="text-subtle">=</span>
      <span key={value} className="text-accent motion-safe:animate-fade-up inline-block">
        &quot;{value}&quot;
      </span>
    </p>
  );
}

function TokenRow({ name, value }: { name: string; value: string }) {
  return (
    <p className="flex justify-between gap-3">
      <span className="text-muted">{name}</span>
      <span key={value} className="text-fg motion-safe:animate-fade-up">
        {value}
      </span>
    </p>
  );
}

/** Accessible segmented control built on native radio inputs (arrow keys work for free). */
function Segmented<T extends string>({
  legend,
  name,
  value,
  onChange,
  options,
}: {
  legend: string;
  name: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <fieldset>
      <legend className="label-mono mb-2.5 text-subtle">{legend}</legend>
      <div className="flex rounded-md border border-border bg-canvas p-0.5">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex h-8 flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-[5px] px-2 text-[12px] text-muted transition-colors hover:text-fg has-checked:bg-elevated has-checked:text-fg has-checked:shadow-[0_0_0_1px_var(--border-strong)] has-focus-visible:outline-2 has-focus-visible:outline-accent"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
