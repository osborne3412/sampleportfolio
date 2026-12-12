import { AlertTriangle, ArrowRight, Inbox, RefreshCw, TrendingUp } from "lucide-react";
import type { CSSProperties } from "react";
import { playground, type SettlementStatus } from "@/data/portfolio";
import { cn, formatINR } from "@/lib/utils";
import { accentTokens, densityTokens, type AccentKey, type Density, type ViewState } from "./tokens";

const statusStyles: Record<SettlementStatus, string> = {
  settled: "text-positive bg-positive/10",
  pending: "text-warning bg-warning/10",
  failed: "text-negative bg-negative/10",
};

/**
 * A mini fintech data card driven entirely by tokens + a view state.
 * Every visual decision (padding, row height, type size, radius, accent)
 * is a CSS variable, exactly like a Figma variable mode switch.
 */
export function FintechCard({
  density,
  accent,
  state,
  onRefresh,
}: {
  density: Density;
  accent: AccentKey;
  state: ViewState;
  onRefresh: () => void;
}) {
  const t = densityTokens[density];
  const a = accentTokens[accent];
  const { sample, copy } = playground;
  const rows = sample.rows.slice(0, t.visibleRows);
  const hiddenCount = sample.rows.length - rows.length;
  const isLoading = state === "loading";

  const vars = {
    "--pad": `${t.pad}px`,
    "--gap": `${t.gap}px`,
    "--row-h": `${t.rowHeight}px`,
    "--cell-x": `${t.cellX}px`,
    "--fs": `${t.fontSize}px`,
    "--value-fs": `${t.valueSize}px`,
    "--radius": `${t.radius}px`,
    "--pg-accent-d": a.dark,
    "--pg-accent-l": a.light,
  } as CSSProperties;

  return (
    <div
      style={vars}
      aria-busy={isLoading}
      className={cn(
        "w-full overflow-hidden rounded-[var(--radius)] border border-border bg-surface text-fg shadow-card",
        "[--pg-accent:var(--pg-accent-d)] light:[--pg-accent:var(--pg-accent-l)]",
        "transition-[border-radius] duration-200",
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 px-[var(--pad)] pt-[var(--pad)] transition-[padding] duration-200">
        <div>
          <p className="text-[length:var(--fs)] font-medium leading-tight">{sample.title}</p>
          <p className="mt-1 font-mono text-[10.5px] text-subtle">
            {sample.period} · {sample.currency}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span aria-hidden className="flex rounded-md border border-border p-0.5 font-mono text-[10px]">
            <span className="rounded-[4px] bg-[color-mix(in_oklab,var(--pg-accent)_16%,transparent)] px-1.5 py-0.5 text-[var(--pg-accent)]">
              7D
            </span>
            <span className="px-1.5 py-0.5 text-subtle">30D</span>
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            aria-label="Refresh settlements"
            className="flex size-7 items-center justify-center rounded-md border border-border text-muted transition-colors hover:bg-elevated hover:text-fg focus-visible:outline-[var(--pg-accent)] disabled:opacity-50"
          >
            <RefreshCw className={cn("size-3.5", isLoading && "motion-safe:animate-spin")} aria-hidden />
          </button>
        </div>
      </div>

      {/* Headline value */}
      <div className="flex items-end justify-between gap-4 px-[var(--pad)] pt-[var(--gap)] transition-[padding] duration-200">
        <div className="min-w-0">
          {isLoading ? (
            <Skeleton className="h-[var(--value-fs)] w-40" />
          ) : (
            <p
              className={cn(
                "text-[length:var(--value-fs)] font-semibold leading-none tracking-[-0.03em] tabular-nums transition-[font-size] duration-200",
                state === "error" && "text-muted",
              )}
            >
              {state === "empty" ? formatINR(0) : formatINR(sample.total)}
            </p>
          )}
          <div className="mt-2 flex h-5 items-center gap-2 text-[11px]">
            {state === "data" ? (
              <>
                <span className="inline-flex items-center gap-1 rounded bg-positive/10 px-1.5 py-0.5 font-mono text-positive">
                  <TrendingUp className="size-3" aria-hidden />+{sample.deltaPct}%
                </span>
                <span className="whitespace-nowrap text-subtle">{copy.deltaLabel}</span>
              </>
            ) : null}
            {state === "error" ? (
              <>
                <span className="rounded bg-warning/10 px-1.5 py-0.5 font-mono text-warning">{copy.stale}</span>
                <span className="whitespace-nowrap text-subtle">{copy.lastSynced} {sample.lastSynced}</span>
              </>
            ) : null}
            {state === "empty" ? <span className="text-subtle">{copy.noActivity}</span> : null}
            {isLoading ? <Skeleton className="h-3.5 w-28" /> : null}
          </div>
        </div>
        <Sparkline series={sample.series} state={state} />
      </div>

      {/* Body */}
      <div className="mt-[var(--pad)] border-t border-border transition-[margin] duration-200">
        {state === "data" ? (
          <table className="w-full border-collapse text-[length:var(--fs)]">
            <caption className="sr-only">Recent settlements</caption>
            <thead>
              <tr className="font-mono text-[10px] uppercase tracking-[0.06em] text-subtle">
                {copy.columns.map((column, i) => (
                  <th
                    key={column}
                    scope="col"
                    className={cn("h-8 px-[var(--cell-x)] font-normal", i === copy.columns.length - 1 ? "text-right" : "text-left")}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                return (
                  <tr key={row.id} className="border-t border-border transition-colors hover:bg-elevated/60">
                    <td className="h-[var(--row-h)] px-[var(--cell-x)] transition-[height,padding] duration-200">
                      <span className="block truncate">{row.counterparty}</span>
                    </td>
                    <td className="h-[var(--row-h)] px-[var(--cell-x)]">
                      <span className={cn("inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-medium", statusStyles[row.status])}>
                        <span aria-hidden className="size-1 rounded-full bg-current" />
                        {copy.statuses[row.status]}
                      </span>
                    </td>
                    <td
                      className={cn(
                        "h-[var(--row-h)] px-[var(--cell-x)] text-right font-mono tabular-nums",
                        row.status === "failed" && "text-subtle",
                      )}
                    >
                      {formatINR(row.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : null}

        {isLoading ? (
          <div aria-hidden>
            <div className="flex h-8 items-center px-[var(--cell-x)]">
              <Skeleton className="h-2.5 w-20" />
            </div>
            {Array.from({ length: t.visibleRows }).map((_, i) => (
              <div key={i} className="flex h-[var(--row-h)] items-center justify-between gap-4 border-t border-border px-[var(--cell-x)]">
                <Skeleton className="h-3" style={{ width: `${38 + ((i * 17) % 24)}%` }} />
                <Skeleton className="h-3 w-16" />
              </div>
            ))}
          </div>
        ) : null}

        {state === "empty" ? (
          <div className="flex flex-col items-center px-[var(--pad)] py-[calc(var(--pad)*1.75)] text-center">
            <span className="flex size-9 items-center justify-center rounded-full border border-border bg-elevated text-subtle">
              <Inbox className="size-4" aria-hidden />
            </span>
            <p className="mt-3 text-[length:var(--fs)] font-medium">{copy.empty.title}</p>
            <p className="mt-1 max-w-[30ch] text-[12px] leading-relaxed text-muted">{copy.empty.text}</p>
            <button
              type="button"
              className="mt-4 h-8 rounded-md border border-border-strong px-3 text-[12px] font-medium text-fg transition-colors hover:bg-elevated focus-visible:outline-[var(--pg-accent)]"
            >
              {copy.empty.action}
            </button>
          </div>
        ) : null}

        {state === "error" ? (
          <div role="alert" className="p-[var(--pad)]">
            <div className="flex gap-3 rounded-md border border-negative/25 bg-negative/5 p-3">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-negative" aria-hidden />
              <div className="min-w-0">
                <p className="text-[length:var(--fs)] font-medium">{copy.error.title}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">{copy.error.text}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onRefresh}
                    className="h-8 rounded-md bg-[var(--pg-accent)] px-3 text-[12px] font-semibold text-accent-fg transition-opacity hover:opacity-90 focus-visible:outline-[var(--pg-accent)]"
                  >
                    {copy.error.action}
                  </button>
                  <code className="font-mono text-[10.5px] text-subtle">{copy.error.code}</code>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border px-[var(--pad)] py-2.5 text-[11px] transition-[padding] duration-200">
        <span className="font-mono text-subtle">
          {isLoading ? copy.syncing : `${copy.synced} ${sample.lastSynced}`}
        </span>
        {state === "data" ? (
          <span className="inline-flex items-center gap-1 font-medium text-[var(--pg-accent)]">
            {hiddenCount > 0 ? `${copy.viewAll} ${sample.rows.length}` : copy.viewReport}
            <ArrowRight className="size-3" aria-hidden />
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Skeleton({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      style={style}
      className={cn("block rounded bg-elevated motion-safe:animate-shimmer", className)}
    />
  );
}

function Sparkline({ series, state }: { series: number[]; state: ViewState }) {
  const width = 112;
  const height = 40;
  const pad = 2;

  if (state === "loading") return <Skeleton className="h-10 w-28 shrink-0" />;

  if (state === "empty") {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="shrink-0">
        <line
          x1={pad}
          x2={width - pad}
          y1={height - 6}
          y2={height - 6}
          className="stroke-border-strong"
          strokeWidth={1.5}
          strokeDasharray="3 4"
        />
      </svg>
    );
  }

  const min = Math.min(...series);
  const max = Math.max(...series);
  const points = series.map((value, i) => [
    pad + (i * (width - pad * 2)) / (series.length - 1),
    height - pad - ((value - min) / (max - min || 1)) * (height - pad * 2 - 4),
  ]);
  const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${width - pad} ${height} L${pad} ${height} Z`;
  const stale = state === "error";
  const [lastX, lastY] = points[points.length - 1];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="shrink-0 overflow-visible">
      <defs>
        <linearGradient id="pg-spark-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--pg-accent)", stopOpacity: stale ? 0 : 0.28 }} />
          <stop offset="1" style={{ stopColor: "var(--pg-accent)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#pg-spark-fill)" />
      <path
        d={line}
        fill="none"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={stale ? "3 3" : undefined}
        className={stale ? "stroke-subtle" : "stroke-[var(--pg-accent)]"}
      />
      {!stale ? <circle cx={lastX} cy={lastY} r={2.5} className="fill-[var(--pg-accent)]" /> : null}
    </svg>
  );
}
