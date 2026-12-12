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

- **Inter** for UI and body copy (`font-sans`), via `next/font`, self-hosted.
- **JetBrains Mono** for eyebrows, tags, dates, numbers and code (`font-mono`).
- Scale: display 40 / 52 / 64px (−0.035em), section titles 28–32px (−0.025em),
  body 15–17px with a 1.6–1.75 line height, mono labels 10–11px uppercase with +0.08em tracking (`label-mono`).
- Numbers in data UI use `tabular-nums`.

## Spacing, shape, motion

- 4px base grid; container 1120px max with 20 / 32px gutters.
- Sections: 96px vertical padding on desktop, 80px on mobile.
- Radius: 6px controls, 10px cards, 12px large panels, full for pills.
- Hairline bento grids use a 1px `gap` over `bg-border`.
- Motion: 150–200ms, opacity and transform only. All animation and smooth scrolling
  is disabled under `prefers-reduced-motion`.

## Accessibility

- Skip link, semantic landmarks, one `h1` per page.
- Segmented controls are native radio groups (arrow keys work), with visible focus rings.
- Live regions announce playground changes and the "email copied" status.
- Every icon-only button has an `aria-label`. Decorative SVGs are `aria-hidden`.
