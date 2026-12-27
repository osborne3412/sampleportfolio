# Design tokens & decisions

The visual system behind the portfolio. All values live as CSS variables in
`src/app/globals.css` and are exposed to Tailwind via `@theme inline`, so a
palette change happens in one place.

## Theme

Default: **dark charcoal**. It gives higher contrast and calmer density for data-heavy
product work. Light is an **editorial off-white**. The choice is saved to
`localStorage` and applied before first paint, so the page never flashes.

| Token           | Tailwind            | Dark (default) | Light     | Use                                  |
| --------------- | ------------------- | -------------- | --------- | ------------------------------------ |
| `--bg`          | `bg-canvas`         | `#0A0A0B`      | `#FAFAF9` | Page background                      |
| `--surface`     | `bg-surface`        | `#111113`      | `#FFFFFF` | Cards, panels                        |
| `--elevated`    | `bg-elevated`       | `#18181B`      | `#F4F4F2` | Hover, selected, placeholders        |
| `--border`      | `border-border`     | `#1F1F23`      | `#E7E6E3` | 1px hairlines (default border color) |
| `--border-strong` | `border-border-strong` | `#2E2E34`   | `#D6D5D1` | Inputs, emphasized edges             |
| `--fg`          | `text-fg`           | `#EDEDEF`      | `#0A0A0B` | Primary text                         |
| `--muted`       | `text-muted`        | `#A1A1AA`      | `#52525B` | Body copy                            |
| `--subtle`      | `text-subtle`       | `#82828C`      | `#6B6B73` | Metadata, labels (≥ 4.5:1)           |
| `--accent`      | `text-accent`       | `#8B9CFF`      | `#3D4FE0` | Used sparingly: focus, highlights    |
| `--positive`    | `text-positive`     | `#3DD68C`      | `#16A34A` | Status, gains                        |
| `--negative`    | `text-negative`     | `#F87171`      | `#DC2626` | Errors, failures                     |
| `--warning`     | `text-warning`      | `#F5B454`      | `#B45309` | Pending, stale, TODO markers         |

## Typography

- **General Sans** for titles (`h1`–`h3`, `font-title`). **Satoshi** for everything else (`font-sans`).
  Both load from Fontshare's CSS API in `src/app/layout.tsx`; the files aren't in this repo because
  their licence limits redistribution.
- Scale: display 40 / 52 / 64px (−0.03em), section titles 28–32px (−0.025em),
  body 15–18px with a 1.6–1.75 line height, labels 10–11px uppercase with +0.06em tracking (`label-caps`).
- Numbers in data UI use `tabular-nums`.

## Spacing, shape, motion

- 4px base grid; container 1120px max with 20 / 32px gutters.
- Sections: 96px vertical padding on desktop, 80px on mobile.
- Radius: 10px controls, 16px grids, 20px cards and panels, full for pills.
- Hairline bento grids use a 1px `gap` over `bg-border`.
- Hero backdrop (`PixelGrid`): 80 × 50px hairline blocks (48 × 30 on phones). Green trails of 7–12 blocks grow one
  at a time, clear of the copy; under a mouse the trail follows the cursor. Colours are in `.pixel-grid`.
- No eyebrow labels above section titles.
- Motion: 200ms ease-out for controls, 300ms for card shadows. All animation and smooth scrolling
  is disabled under `prefers-reduced-motion`.
- Exception: the visual design ring turns slowly (44s a lap) at an isometric angle, and the flat
  card's camera drifts between details (1.8s a move). Both stop off screen and can be paused.
- Glass (`glass-card`) is reserved for that ring. Everything else stays solid.

## Shadows, buttons and micro interactions

Inspired by [AlignUI](https://alignui.com). `buttonClasses` is adapted from its MIT-licensed
FancyButton. Shadows are layered: a 1px ring instead of a border, a lit edge, then soft falloff.

| Token               | Use                                                    |
| ------------------- | ------------------------------------------------------ |
| `shadow-card`       | Cards, panels and grids at rest                        |
| `shadow-card-hover` | Clickable cards on hover                               |
| `shadow-primary`    | Primary button, with a sheen that strengthens on hover |
| `shadow-secondary`  | Secondary and icon buttons; settles flat on hover      |
| `shadow-chip`       | Tags, icon tiles, media frames                         |

- Button icons nudge 2px the way they point (`nudge`). Buttons press to 98%.
- Icon tiles fill with the accent when their card is hovered.

## Accessibility

- Skip link, semantic landmarks, one `h1` per page.
- Ring cards are buttons: Tab turns each one flat, Escape puts it back. It has previous, next and
  pause buttons, and stays still under reduced motion.
- Live regions announce the "email copied" status.
- Every icon-only button has an `aria-label`. Decorative SVGs are `aria-hidden`.
