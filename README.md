# Osborne: Portfolio

Personal portfolio for a Product Designer / AI-native builder. Built with
**Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Lucide**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (type-checks too)
npm run lint
```

## Edit content

**Every word on the site lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).**
Search it for `TODO`. Any string containing `[TODO: …]` shows on the page as an amber dashed
chip, so gaps are visible in the browser too.

- **Images / GIFs:** put files in `public/work/<project>/…` and set `src` on the matching
  `cover` or `media` entry (e.g. `src: "/work/weather/cover.png"`). Until then, a labelled
  16:9 placeholder frame tells you what to drop in.
- **Visual design gallery:** titles are in `gallery`, screens in `public/visual-design/`, and each
  card's animation in `src/components/visual-design/` (`scenes.tsx` and `gallery.css`).
  Replace client names in a design before adding it: this repo is public.
- **Articles:** edit `articles`. Set `href` to make a row clickable.
  An empty list hides the section.
- **Resume:** add `public/resume.pdf`.
- **New case study:** add an object to `caseStudies`. The `/work/[slug]` page, homepage card,
  sitemap and "next case study" link update automatically. Sections are built from typed
  blocks: `paragraph`, `list`, `cards`, `steps`, `table`, `metrics`, `callout`, `quote`, `media`.

## Structure

```
src/
├── app/
│   ├── layout.tsx              # fonts, metadata, no-flash theme script, nav + footer
│   ├── page.tsx                # homepage
│   ├── globals.css             # design tokens → Tailwind @theme
│   ├── work/[slug]/page.tsx    # case-study template (statically generated)
│   ├── opengraph-image.tsx     # social preview card
│   ├── sitemap.ts · robots.ts · icon.svg · not-found.tsx
├── components/
│   ├── layout/                 # Navbar, ThemeToggle, Footer
│   ├── sections/               # Hero, PixelGrid, SelectedWork, Experience, Articles, Contact
│   ├── visual-design/          # glass card gallery with animated UI scenes
│   ├── case-study/             # header, block renderer, table of contents, next project
│   └── ui/                     # Button, primitives, MediaFrame, RichText, CopyEmailButton, BrandIcons
├── data/portfolio.ts           # ← all content
└── lib/                        # cn(), isTodo(), useActiveSection()
```

Design tokens and decisions: see [`DESIGN.md`](DESIGN.md).

## Deploy

`npm run build` produces a fully static site in `out/` (Next.js static export), so it runs on
any static host.

### Cloudflare Workers

`wrangler.jsonc` is already set up to serve `out/` as static assets.

1. In Cloudflare: **Workers & Pages → Create → Import a repository** and pick this repo.
2. Build command: `npm run build` · Deploy command: `npx wrangler deploy`.
3. The `name` in `wrangler.jsonc` must match your Worker's name in the dashboard.

Test locally with `npm run build && npx wrangler dev`.

### Vercel

Import the repo at [vercel.com/new](https://vercel.com/new) and keep the defaults.

After the first deploy, set `site.url` in `portfolio.ts` to your production domain and redeploy
(it's used for canonical URLs, the sitemap and social cards).
