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
