/**
 * Design tokens for the playground's FintechCard. These mirror how I'd set
 * up Figma variables: one "density" collection with two modes and one
 * "accent" collection with light/dark values.
 */

export type Density = "compact" | "comfortable";
export type AccentKey = "indigo" | "emerald" | "amber" | "rose";
export type ViewState = "data" | "loading" | "empty" | "error";

export const densityTokens: Record<
  Density,
  {
    label: string;
    pad: number;
    gap: number;
    rowHeight: number;
    cellX: number;
    fontSize: number;
    valueSize: number;
    radius: number;
    visibleRows: number;
  }
> = {
  compact: {
    label: "Compact / Pro",
    pad: 16,
    gap: 12,
    rowHeight: 34,
    cellX: 12,
    fontSize: 12,
    valueSize: 26,
    radius: 10,
    visibleRows: 5,
  },
  comfortable: {
    label: "Comfortable",
    pad: 24,
    gap: 18,
    rowHeight: 48,
    cellX: 16,
    fontSize: 14,
    valueSize: 32,
    radius: 14,
    visibleRows: 3,
  },
};

export const accentTokens: Record<AccentKey, { label: string; dark: string; light: string }> = {
  indigo: { label: "Indigo", dark: "#8B9CFF", light: "#3D4FE0" },
  emerald: { label: "Emerald", dark: "#34D399", light: "#047857" },
  amber: { label: "Amber", dark: "#FBBF24", light: "#B45309" },
  rose: { label: "Rose", dark: "#FB7185", light: "#BE123C" },
};

export const viewStates: { value: ViewState; label: string }[] = [
  { value: "data", label: "Data" },
  { value: "loading", label: "Loading" },
  { value: "empty", label: "Empty" },
  { value: "error", label: "Error" },
];
