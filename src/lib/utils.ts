/** Tiny className joiner — avoids pulling in clsx for one function. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** True when a string still contains a "[TODO: …]" placeholder. */
export function isTodo(value: string | undefined | null) {
  return !value || value.includes("[TODO");
}

/** True for absolute http(s) links (rendered with target="_blank"). */
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

/**
 * Deterministic Indian-numbering currency formatter (₹12,34,567).
 * Written by hand so server and browser output never differ (no ICU drift).
 */
export function formatINR(value: number) {
  const digits = Math.round(Math.abs(value)).toString();
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const grouped = rest
    ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${lastThree}`
    : lastThree;
  return `${value < 0 ? "−" : ""}₹${grouped}`;
}
