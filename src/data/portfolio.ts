/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  portfolio.ts — the single source of truth for every word, link and project
 *  on the site. Components never hard-code copy; they read from here.
 *
 *  HOW TO FINISH THIS FILE
 *  1. Search for "TODO" (comments) and "[TODO" (on-page placeholders).
 *  2. Any string containing "[TODO: …]" renders on the page as an amber dashed
 *     chip, so you can also spot gaps visually with `npm run dev`.
 *  3. Case-study narratives are drafted from your brief. Rewrite them in your
 *     own words and check every claim before shipping. They're marked
 *     "TODO: verify".
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ────────────────────────────── Types ────────────────────────────── */

export type IconName =
  | "landmark"
  | "workflow"
  | "briefcase"
  | "map-pin"
  | "compass"
  | "layers"
  | "terminal";

export type Media = {
  /** Path inside /public (e.g. "/work/weather/cover.png"). Leave undefined to show a labelled placeholder frame. */
  src?: string;
  alt: string;
  /** What to drop in. Shown inside the placeholder frame until `src` is set. */
  placeholder: string;
  /** Recommended format / size, shown under the placeholder label. */
  hint?: string;
};

export type LinkItem = {
  label: string;
  /** Leave empty ("") to render a visible TODO marker instead of a dead link. */
  href: string;
};

export type Block =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | {
      type: "cards";
      columns?: 2 | 3;
      items: { label?: string; title: string; text: string }[];
    }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "table"; caption: string; columns: string[]; rows: string[][] }
  | { type: "metrics"; items: { label: string; value: string; note?: string }[] }
  | { type: "callout"; label: string; text: string }
  | { type: "quote"; text: string; source: string }
  | { type: "media"; media: Media };

export type CaseStudySection = {
  /** Used as the anchor id + table-of-contents entry. */
  id: string;
  title: string;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** Optional period shown beside the title, e.g. "2025–2026". */
  period?: string;
  badge: string;
  /** The "angle": one or two sentences that frame the project. */
  summary: string;
  /** One-line outcome shown on the homepage card. */
  outcome: string;
  tags: string[];
  meta: { label: string; value: string }[];
  links?: LinkItem[];
  cover: Media;
  sections: CaseStudySection[];
};

export type Article = {
  title: string;
  /** One or two sentences on what the reader gets. */
  summary: string;
  /** e.g. "Mar 2026" */
  date: string;
  /** e.g. "5 min read" */
  readTime: string;
  /** Link to the article. While empty, the card shows as a placeholder and isn't clickable. */
  href: string;
  cover: Media;
};

export type VisualDesign = {
  src: string;
  /** Original pixel size of the image. */
  width: number;
  height: number;
  title: string;
  description: string;
  kind: string;
  alt: string;
  /** Details the camera zooms into, in random order. */
  focus: { x: number; y: number; zoom: number }[];
};

export type Role = {
  role: string;
  org: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  tags: string[];
};

/* ────────────────────────────── Site ────────────────────────────── */

export const site = {
  name: "Osborne",
  title: "Osborne · Product Designer & AI-Native Builder",
  description:
    "Product Designer who thinks in systems and ships in code. 3+ years designing fintech and SaaS products, from Figma systems to working React prototypes built with Claude Code.",
  // TODO: Replace with your production domain after the first Vercel deploy (used for SEO, sitemap + social cards).
  url: "https://osborne-portfolio.vercel.app",
  email: "osborneadesign@gmail.com",
  location: "Chennai, India",
  availability: {
    label: "Available Immediately • Open to Relocation",
    short: "Available",
  },
  relocationNote:
    "Immediate Joiner • Open to Bengaluru, Mumbai, Pune, Hyderabad, Gurugram, Chennai & Remote",
  social: {
    github: "https://github.com/osborne3412",
    linkedin: "https://www.linkedin.com/in/osborneadesign/",
  },
  // TODO: Add your resume PDF at /public/resume.pdf (the file name must match this path).
  resume: "/resume.pdf",
  footerCredit: "Designed in Figma. Built with Claude Code.",
} as const;

/* ─────────────────────────── Navigation ─────────────────────────── */

export const navItems = [
  { label: "Work", href: "/#work", section: "work" },
  { label: "Visuals", href: "/#visual-design", section: "visual-design" },
  { label: "How I Work", href: "/#how-i-work", section: "how-i-work" },
  { label: "Experience", href: "/#experience", section: "experience" },
] as const;

export const navCta = { label: "Get in Touch", href: "/#contact" } as const;

/* ────────────────────────────── Hero ────────────────────────────── */

export const hero = {
  eyebrow: ["Product Design", "Product Strategy", "Claude Code"],
  headline: {
    lead: "Product Designer who thinks in systems",
    emphasis: "and ships in code.",
  },
  subheadline:
    "3+ years designing fintech and SaaS products across Indian startups and an international design agency. I bridge business complexity, Figma systems, and functional AI-built prototypes.",
  primaryCta: { label: "View Selected Work", href: "#work" },
  secondaryCta: { label: "Download Resume", href: site.resume },
  proof: [
    {
      label: "Domain Edge",
      value: "Fintech, Complex Workflows & B.Com Financial Literacy",
      icon: "landmark",
    },
    {
      label: "Workflow",
      value: "Figma (Auto Layout & Variables) → Live React via Claude Code",
      icon: "workflow",
    },
    {
      label: "Track Record",
      value: "Startups + International Remote Agency (Poland)",
      icon: "briefcase",
    },
    {
      label: "Location",
      value: "Chennai • Open to Bengaluru, Mumbai, Pune, Hyderabad, NCR & Remote",
      icon: "map-pin",
    },
  ] satisfies { label: string; value: string; icon: IconName }[],
};

/* ──────────────────────── Section headings ──────────────────────── */

export const sections = {
  work: {
    eyebrow: "Selected Work",
    title: "Three projects, end to end.",
    description:
      "From framing the problem to shipping the UI: a live product I designed and built, a high-trust fintech redesign, and 0-to-1 product advisory.",
  },
  visual: {
    eyebrow: "Visual Design",
    title: "Interfaces, up close.",
    description: "Dashboards, mobile apps and emails. Point at one to see it flat, or click to bring it closer.",
  },
  process: {
    eyebrow: "How I Work",
    title: "A three-step operating system.",
    description:
      "Product thinking, systems design and working code in one loop, owned by one person.",
  },
  experience: {
    eyebrow: "Experience",
    title: "Background",
    description:
      "Fintech and SaaS product design across Indian startups, an international agency and independent consulting.",
  },
  articles: {
    eyebrow: "Articles",
    title: "Notes from the work.",
    description: "Writing on product design, design systems and building with AI.",
  },
};

/* ───────────────────────────── Visual Design ───────────────────────────── */

// The ring looks best with five to eight designs.
// To add one: put the image in /public/visual-design (about 2000px wide), then
// list 3–5 details worth zooming into. `x` and `y` are the centre of the detail
// in pixels on the original image; `zoom` of 1.8–2.3 stays sharp.
export const visualDesigns: VisualDesign[] = [
  {
    src: "/visual-design/restaurant-order-list.webp",
    width: 2000,
    height: 1500,
    title: "iTable.me",
    description: "Order management for restaurants",
    kind: "Web dashboard",
    alt: "Restaurant order list with date and branch filters, order status counts and a table of orders",
    focus: [
      { x: 790, y: 684, zoom: 2.2 }, // status counts
      { x: 1450, y: 430, zoom: 2.1 }, // filters and export
      { x: 1480, y: 990, zoom: 2.1 }, // order table
      { x: 400, y: 610, zoom: 2.1 }, // navigation
    ],
  },
  {
    src: "/visual-design/goal-investing-app.webp",
    width: 2000,
    height: 1500,
    title: "Inv.Capital",
    description: "Goal-based investing",
    kind: "Mobile app",
    alt: "Investing app screens: welcome, goal picker, rewards and an investment calculator",
    focus: [
      { x: 520, y: 290, zoom: 2.2 }, // returns banner
      { x: 690, y: 680, zoom: 2.3 }, // bond card
      { x: 1270, y: 720, zoom: 2.2 }, // rewards
      { x: 1040, y: 140, zoom: 2.2 }, // goal picker
      { x: 930, y: 1240, zoom: 2.2 }, // calculator
    ],
  },
  {
    src: "/visual-design/restaurant-sales-mobile.webp",
    width: 2000,
    height: 1203,
    title: "iTable",
    description: "Sales and profit at a glance",
    kind: "Mobile dashboard",
    alt: "Dark mobile dashboard with daily sales, daily profit and branch sales charts",
    focus: [
      { x: 1000, y: 470, zoom: 2.2 }, // branch sales chart
      { x: 420, y: 330, zoom: 2.2 }, // daily totals
      { x: 1000, y: 865, zoom: 2.2 }, // discounts and receipts
      { x: 1580, y: 520, zoom: 2.2 }, // weekly and monthly
    ],
  },
  {
    src: "/visual-design/p2p-lending-review.webp",
    width: 2000,
    height: 1422,
    title: "P2P Empire",
    description: "Comparing P2P lending platforms",
    kind: "Mobile web",
    alt: "Mobile review page for a lending platform with ratings, features and highlights",
    focus: [
      { x: 460, y: 190, zoom: 2.2 }, // review header
      { x: 400, y: 640, zoom: 2.1 }, // summary card
      { x: 1010, y: 420, zoom: 2.2 }, // ratings
      { x: 1600, y: 590, zoom: 2.2 }, // table of contents
      { x: 960, y: 960, zoom: 2.2 }, // features
    ],
  },
  {
    src: "/visual-design/sip-emails.webp",
    width: 1600,
    height: 1200,
    title: "SIP updates",
    description: "Confirming a monthly investment",
    kind: "Email",
    alt: "Investment emails: a four-step guide and a confirmation with fund details",
    focus: [
      { x: 1290, y: 430, zoom: 2.1 }, // illustration
      { x: 830, y: 440, zoom: 2 }, // headline
      { x: 1045, y: 900, zoom: 1.8 }, // fund table
      { x: 330, y: 190, zoom: 2 }, // first steps
    ],
  },
  {
    src: "/visual-design/food-allergen-checker.webp",
    width: 1600,
    height: 1200,
    title: "Allergen checker",
    description: "Food safety and ESG ratings",
    kind: "Mobile app",
    alt: "Food scanner screens showing allergens found, ESG rating and alternative products",
    focus: [
      { x: 290, y: 430, zoom: 2 }, // ESG rating
      { x: 800, y: 280, zoom: 2.3 }, // welcome banner
      { x: 1310, y: 640, zoom: 2 }, // allergens found
      { x: 290, y: 690, zoom: 2 }, // alternatives
    ],
  },
];

export const carousel = {
  label: "Visual design work",
  previous: "Previous design",
  next: "Next design",
  play: "Play motion",
  pause: "Pause motion",
};

/* ───────────────────────────── How I Work ───────────────────────────── */

export const process = [
  {
    index: "01",
    title: "Frame the Product Problem",
    text: "Align on business constraints, user drop-offs, and trade-offs before opening Figma.",
    outputs: ["Problem brief", "Constraint map", "Success metrics"],
    icon: "compass",
  },
  {
    index: "02",
    title: "Design Resilient Systems",
    text: "Build scalable components, Auto Layout structures, variables, and real empty/error edge cases.",
    outputs: ["Component library", "Variables & tokens", "Edge-state matrix"],
    icon: "layers",
  },
  {
    index: "03",
    title: "Ship Functional Prototypes",
    text: "Move past static clickable rectangles by building working React/Tailwind interfaces with Claude Code to test real interactions fast.",
    outputs: ["Live React build", "Real-data states", "Shareable preview URL"],
    icon: "terminal",
  },
] satisfies {
  index: string;
  title: string;
  text: string;
  outputs: string[];
  icon: IconName;
}[];

// TODO: verify. Trim or extend so it matches tools you'd be happy to be interviewed on.
export const toolkit = [
  {
    group: "Product",
    items: ["Product discovery", "Problem framing", "Competitive UX analysis", "MVP scoping", "Prioritization"],
  },
  {
    group: "Design",
    items: ["Figma", "Auto Layout", "Variables & tokens", "Design systems", "Prototyping", "FigJam"],
  },
  {
    group: "Build",
    items: ["Claude Code", "React", "Next.js", "TypeScript", "Tailwind CSS", "Git & GitHub", "Vercel"],
  },
  {
    group: "Domain",
    items: ["Fintech", "B2B SaaS", "Onboarding & KYC", "Data-dense dashboards", "B.Com financial literacy"],
  },
];

/* ───────────────────────────── Experience ───────────────────────────── */

// TODO (optional): Replace generic company descriptors with real names where you're allowed to share them.
export const experience: Role[] = [
  {
    role: "Independent Product & UX Consultant",
    org: "Self-employed",
    location: "Chennai · Remote",
    period: "Aug 2025 – Present",
    current: true,
    summary:
      "Product discovery, UX flows, design systems, and AI-assisted prototyping for early-stage teams and independent web builds.",
    tags: ["Product discovery", "Design systems", "Claude Code"],
  },
  {
    role: "Product Designer",
    org: "Fintech Startup",
    location: "Chennai",
    period: "Jan 2025 – Jul 2025",
    summary: "Owned core product flows and UI execution for a fast-moving fintech product.",
    tags: ["Fintech", "Core flows", "UI execution"],
  },
  {
    role: "Product Designer (Contract, Remote)",
    org: "Design Agency",
    location: "Poland · Remote",
    period: "Jan 2022 – Nov 2022",
    summary: "Delivered remote UX/UI engagements across international client products.",
    tags: ["Agency", "International clients", "UX/UI"],
  },
  {
    role: "UI/UX Designer (Remote)",
    org: "Fintech Company",
    location: "Mumbai · Remote",
    period: "Dec 2020 – Dec 2021",
    summary: "Designed end-to-end digital financial interfaces from first principles.",
    tags: ["Fintech", "End-to-end UI"],
  },
];

export const education = {
  degree: "Bachelor of Commerce (B.Com)",
  // TODO (optional): Add your college / university name, e.g. "University of Madras".
  institution: "",
  year: "2020",
  summary: "Foundation in finance, accounting, and business logic.",
};

/* ──────────────────────────── UI labels ──────────────────────────── */

export const ui = {
  skipToContent: "Skip to content",
  caseStudiesCount: "case studies",
  readCaseStudy: "Read case study",
  readArticle: "Read article",
  comingSoon: "Coming soon",
  outcome: "Outcome",
  outputs: "Outputs",
  toolkit: "Toolkit",
  current: "Current",
  resume: "Resume PDF",
  backToTop: "Top",
  placeholderPrefix: "Drop in",
  allWork: "All work",
  onThisPage: "On this page",
  nextCaseStudy: "Next case study",
  exploreBuild: { label: "Explore the build", text: "Try the live product or read the code." },
  notFound: {
    eyebrow: "404 · Not found",
    title: "This page doesn’t exist.",
    text: "The link may be outdated, or the case study has moved.",
    cta: "Back to home",
  },
};

/* ───────────────────────────── Articles ───────────────────────────── */

// TODO: Replace with your articles. Put cover images in /public/articles and set
// `cover.src` (e.g. "/articles/my-post.png"). Leave the list empty to hide the section.
export const articles: Article[] = [
  {
    title: "[TODO: article 1 title]",
    summary: "[TODO: one or two sentences on what the reader will learn]",
    date: "[TODO: date]",
    readTime: "[TODO: read time]",
    href: "",
    cover: {
      alt: "Article 1 cover",
      placeholder: "Article cover image",
      hint: "1600 × 900 · PNG or JPG",
    },
  },
  {
    title: "[TODO: article 2 title]",
    summary: "[TODO: one or two sentences on what the reader will learn]",
    date: "[TODO: date]",
    readTime: "[TODO: read time]",
    href: "",
    cover: {
      alt: "Article 2 cover",
      placeholder: "Article cover image",
      hint: "1600 × 900 · PNG or JPG",
    },
  },
  {
    title: "[TODO: article 3 title]",
    summary: "[TODO: one or two sentences on what the reader will learn]",
    date: "[TODO: date]",
    readTime: "[TODO: read time]",
    href: "",
    cover: {
      alt: "Article 3 cover",
      placeholder: "Article cover image",
      hint: "1600 × 900 · PNG or JPG",
    },
  },
];

/* ────────────────────────────── Contact ────────────────────────────── */

export const contact = {
  eyebrow: "Contact",
  headline: {
    lead: "Looking for a product-minded designer who can own the problem and ship working UI?",
    emphasis: "Let’s talk.",
  },
  description:
    "Open to Product Designer and Founding Designer roles in fintech, B2B SaaS and AI-first teams. Available to start immediately.",
};

/* ──────────────────────────── Case studies ──────────────────────────── */

export const caseStudies: CaseStudy[] = [
  /* ─────────────── 1. Multi-Model Weather Forecast Tracker ─────────────── */
  // TODO: verify. This narrative is drafted from your brief. Rewrite it in your own words,
  // confirm every claim and fill in each "[TODO: …]".
  {
    slug: "multi-model-weather-tracker",
    title: "Multi-Model Weather Forecast Tracker",
    badge: "Live Build • Design + Product + Code",
    summary:
      "An end-to-end 0-to-1 product I designed in Figma and built with Claude Code for an active weather-tracking community.",
    outcome:
      "Turned a 4+ site, tab-juggling routine into one mobile-first view for comparing ECMWF, GFS and ICON runs, shipped live and iterated with the community.",
    tags: ["0→1 Product", "Data-dense UX", "Mobile-first", "Figma → Claude Code"],
    meta: [
      { label: "Role", value: "Product Designer & Builder (solo)" },
      { label: "Timeline", value: "[TODO: e.g. 2025 – Present]" },
      { label: "Platform", value: "Responsive web, mobile-first" },
      // TODO: Confirm the exact stack you shipped with.
      { label: "Stack", value: "Figma · Claude Code · React · Tailwind CSS" },
    ],
    links: [
      // TODO: Add the live URL and repo URL. Empty hrefs render as visible TODO markers.
      { label: "Live Demo", href: "" },
      { label: "GitHub", href: "" },
    ],
    cover: {
      alt: "Model comparison view of the weather forecast tracker on mobile and desktop",
      placeholder: "Hero GIF: switching between ECMWF, GFS and ICON runs on mobile",
      hint: "1600 × 900 · GIF or MP4 poster",
    },
    sections: [
      {
        id: "problem",
        title: "Problem",
        blocks: [
          {
            type: "paragraph",
            text: "When a depression forms over the Bay of Bengal, the people who track it closely (hobbyists, storm chasers, local weather pages) open the same set of tabs: model charts on Meteologix, guidance maps on Tropical Tidbits, official warnings from JTWC, and a stream of screenshots in group chats.",
          },
          {
            type: "paragraph",
            text: "Every source is good at its job. The cost is in the switching. Different map projections, color scales, units and run times mean the real question (do the models agree, and is that changing?) gets answered from memory and mental math, under time pressure, usually on a phone.",
          },
          {
            type: "callout",
            label: "Problem statement",
            text: "How might we let a weather tracker compare what multiple numerical models predict for the same place and time, and see how much they agree, in under a minute on a phone?",
          },
          {
            type: "media",
            media: {
              alt: "Collage of the multi-tab workflow trackers used before",
              placeholder: "Before: collage of the 4-tab workflow (Meteologix, Tropical Tidbits, JTWC, chat screenshots)",
              hint: "1600 × 900 · PNG",
            },
          },
        ],
      },
      {
        id: "why-existing-tools-fail",
        title: "Why Existing Tools Fail",
        blocks: [
          {
            type: "paragraph",
            text: "I mapped how the community actually tracked [TODO: name a specific event, e.g. Cyclone ___ (2025)] and tagged where time and confidence were lost. The tools weren’t wrong. They were built for different jobs, so the comparison work fell on the user.",
          },
          {
            type: "table",
            caption: "Where the existing multi-tool workflow breaks down",
            columns: ["Source", "What trackers use it for", "Where the workflow breaks"],
            rows: [
              [
                "Meteologix",
                "Multi-model charts and meteograms",
                "Comparing runs means stepping through models, parameters and time steps one view at a time",
              ],
              [
                "Tropical Tidbits",
                "Model guidance maps for tropical systems",
                "One model per view; lining up runs and valid times across tabs is manual",
              ],
              [
                "JTWC",
                "Official warnings and track forecasts",
                "Authoritative, but not designed to show model-by-model disagreement",
              ],
              [
                "Group chats",
                "Fast sharing during live events",
                "Screenshots lose their run time and source, so stale forecasts circulate as current",
              ],
            ],
          },
          {
            type: "callout",
            label: "Insight",
            text: "Trackers didn’t need more data. They needed the same data aligned to the same place, valid time and scale, with disagreement made visible instead of hidden.",
          },
        ],
      },
      {
        id: "data-ux-decisions",
        title: "Data UX Decisions",
        blocks: [
          {
            type: "paragraph",
            text: "Numerical model output is dense, noisy and uncertain by nature. Every decision aimed to make disagreement easy to read without implying more certainty than the models have.",
          },
          {
            type: "cards",
            columns: 2,
            items: [
              {
                label: "Alignment",
                title: "Align by valid time, not by run",
                text: "Every model is shown for the same valid time and location, with its run (00Z, 12Z) labelled beside it. Trackers compare predictions for the same moment instead of offsetting forecast hours in their heads.",
              },
              {
                label: "Uncertainty",
                title: "Show the spread, not one answer",
                text: "Where models disagree, the UI shows the range and flags the outlier instead of averaging it away. Agreement is itself a signal worth showing.",
              },
              {
                label: "Freshness",
                title: "Run age is always visible",
                text: "Every value carries its model run timestamp. Output from an older run is visually de-emphasised, so stale data can’t pass as current.",
              },
              {
                label: "Consistency",
                title: "One scale across every model",
                text: "Same units, color ramps and axes for ECMWF, GFS and ICON, so visual differences mean data differences, not styling differences.",
              },
              {
                label: "Mobile",
                title: "Charts designed at 360px first",
                text: "Horizontal scrubbing through forecast hours, tap-to-inspect values and no hover-only information. The product had to work one-handed during a live event.",
              },
              {
                label: "Density",
                title: "Progressive depth",
                text: "A summary row answers “do they agree?” at a glance. Per-model values and detail charts sit one tap deeper for power users.",
              },
            ],
          },
          {
            type: "media",
            media: {
              alt: "Annotated model comparison view",
              placeholder: "Annotated screenshot: ECMWF vs GFS vs ICON comparison view with callouts",
              hint: "1600 × 900 · PNG",
            },
          },
        ],
      },
      {
        id: "build-process",
        title: "Figma-to-Claude-Code Build Process",
        blocks: [
          {
            type: "paragraph",
            text: "I designed the system in Figma, then built it with Claude Code, using the same tokens and component structure on both sides so design changes reached production in hours rather than sprints.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Model the system in Figma",
                text: "Components with Auto Layout and variables for color, spacing and type. Chart specs annotated with data rules: units, rounding, empty and stale states.",
              },
              {
                title: "Translate tokens into code",
                text: "Figma variables mapped 1:1 to CSS variables and Tailwind tokens, so a spacing or color decision has the same name in both tools.",
              },
              {
                title: "Build components with Claude Code",
                text: "I directed Claude Code one component at a time: prompting with the spec, reviewing the output, and refining interaction details, edge states and accessibility myself.",
              },
              {
                title: "Wire real data",
                text: "Connected to [TODO: the data source / API you used for model output] and handled loading, missing-run and timeout states explicitly.",
              },
              {
                title: "Ship, observe, iterate",
                text: "Deployed to [TODO: hosting, e.g. Vercel] and released to the community, then iterated in short cycles on their feedback.",
              },
            ],
          },
          {
            type: "callout",
            label: "Why build it myself",
            text: "A static prototype can’t tell you whether a chart is readable with real, messy model output on a six-inch screen during an active storm. A working build can.",
          },
          {
            type: "media",
            media: {
              alt: "Figma component next to the shipped React component",
              placeholder: "Side by side: Figma component (left) vs. live React component (right)",
              hint: "1600 × 900 · PNG",
            },
          },
        ],
      },
      {
        id: "community-feedback",
        title: "Community Feedback Loop",
        blocks: [
          {
            type: "paragraph",
            text: "Because the product lived inside an active community, feedback arrived at the moments that mattered: while a system was actually forming.",
          },
          {
            type: "list",
            items: [
              "Released early builds to [TODO: community name / channel] and collected feedback through [TODO: e.g. a pinned thread, polls, DMs].",
              "Tagged each piece of feedback as data accuracy, readability, missing model or performance, to separate preferences from real usability issues.",
              "[TODO: Example change #1, e.g. “Users kept losing track of which run they were viewing, so run time became a persistent label on every chart.”]",
              "[TODO: Example change #2]",
            ],
          },
          {
            type: "metrics",
            items: [
              { label: "Active users", value: "[TODO: insert metric]" },
              { label: "Iterations shipped", value: "[TODO: insert metric]" },
              { label: "Sites per check", value: "[TODO: e.g. 4 → 1]" },
            ],
          },
          {
            type: "quote",
            text: "[TODO: Add a real quote from a community member]",
            source: "[TODO: Name / handle, role in the community]",
          },
        ],
      },
    ],
  },

  /* ─────────────── 2. Fintech Core Workflow Redesign ─────────────── */
  // TODO: verify. Confirm which flows you owned (onboarding / compliance / dashboard) and
  // replace the draft trade-offs and edge states with the real ones. Keep NDA-safe.
  {
    slug: "fintech-core-workflow-redesign",
    title: "Fintech Core Workflow Redesign",
    badge: "Fintech • Product Design",
    summary:
      "Simplifying high-trust financial workflows at a fintech startup, using my B.Com grounding in finance to reduce friction across onboarding, compliance and dashboard flows.",
    outcome:
      "Clearer, shorter high-trust flows with every edge state designed upfront. [TODO: insert headline metric]",
    tags: ["Fintech", "Onboarding & KYC", "Design Systems", "Edge States"],
    meta: [
      { label: "Role", value: "Product Designer" },
      { label: "Company", value: "Fintech startup, Chennai" },
      { label: "Timeline", value: "Jan 2025 – Jul 2025" },
      { label: "Team", value: "[TODO: e.g. PM, 3 engineers, compliance lead]" },
    ],
    cover: {
      alt: "Redesigned onboarding and dashboard screens",
      placeholder: "Overview: redesigned onboarding steps + dashboard (blur sensitive data)",
      hint: "1600 × 900 · PNG",
    },
    sections: [
      {
        id: "context",
        title: "Context",
        blocks: [
          {
            type: "paragraph",
            text: "[TODO: One line on the product, e.g. “A payments platform for small and mid-sized businesses.”] I joined as Product Designer and owned the core product flows end to end, from onboarding and compliance through to the day-to-day dashboard.",
          },
          {
            type: "paragraph",
            text: "Financial products carry a trust tax: every extra field, unclear status or unexplained delay reads as risk. My B.Com background meant I could speak the language of the finance and compliance teams and turn their requirements into flows users could actually finish.",
          },
        ],
      },
      {
        id: "bottleneck",
        title: "User & Business Bottleneck",
        blocks: [
          {
            type: "cards",
            columns: 2,
            items: [
              {
                label: "User",
                title: "Long, opaque flows at high-stakes moments",
                text: "Dense forms, unclear document requirements and statuses like “Under review” with no next step. Users stalled, dropped off or contacted support.",
              },
              {
                label: "Business",
                title: "Drop-off at the most expensive step",
                text: "Every abandoned onboarding was acquisition spend lost, and every “what’s happening with my account?” ticket was ops cost. [TODO: add the baseline numbers you had]",
              },
            ],
          },
          {
            type: "callout",
            label: "Goal",
            text: "Reduce time-to-activation and support contacts without weakening a single compliance requirement.",
          },
        ],
      },
      {
        id: "trade-offs",
        title: "Key UX Trade-offs",
        blocks: [
          {
            type: "cards",
            columns: 2,
            items: [
              {
                label: "Trade-off 01",
                title: "Progressive disclosure vs. everything upfront",
                text: "A short “what you’ll need” checklist before starting (documents, time estimate), then fields revealed step by step. Users could prepare, and each step stayed light.",
              },
              {
                label: "Trade-off 02",
                title: "Save-and-resume vs. single session",
                text: "Compliance steps often need documents users don’t have on hand. Persisting progress per step cost more engineering effort but meant far fewer restarts.",
              },
              {
                label: "Trade-off 03",
                title: "Explain the “why” vs. minimal copy",
                text: "For sensitive asks (ID, bank details), one plain-language line on why we need it beat brevity. Trust needed context more than fewer words.",
              },
              {
                label: "Trade-off 04",
                title: "Specific statuses vs. a generic “Pending”",
                text: "Catch-all states replaced with specific ones that say what’s happening, who it’s waiting on and what comes next, so users didn’t need support to interpret them.",
              },
            ],
          },
        ],
      },
      {
        id: "design-system",
        title: "Design System & Edge States",
        blocks: [
          {
            type: "paragraph",
            text: "The flows sit on a shared Figma component library (Auto Layout components with variables for color, spacing and type), so the same patterns hold across onboarding, settings and the dashboard. Edge states were designed as first-class screens, not left for engineering to improvise.",
          },
          {
            type: "list",
            items: [
              "Document upload: unsupported file, too large, unreadable, upload interrupted",
              "Verification: pending, needs more info, rejected with a reason, re-submission",
              "Data mismatches: name or details that don’t match across documents",
              "Dashboard: empty (new account), partial data, delayed sync, failed transaction",
              "Session: timeout mid-flow with progress preserved",
            ],
          },
          {
            type: "media",
            media: {
              alt: "Component by state matrix from the Figma library",
              placeholder: "Edge-state matrix from Figma (component × state grid)",
              hint: "1600 × 900 · PNG",
            },
          },
        ],
      },
      {
        id: "impact",
        title: "Impact",
        blocks: [
          {
            type: "metrics",
            items: [
              { label: "Onboarding completion", value: "[TODO: insert metric]", note: "e.g. +X% vs. baseline" },
              { label: "Time to activation", value: "[TODO: insert metric]" },
              { label: "Onboarding support tickets", value: "[TODO: insert metric]" },
              { label: "Components reused", value: "[TODO: insert metric]" },
            ],
          },
          {
            type: "paragraph",
            text: "[TODO: 2–3 sentences on what changed for users and the business, and what you’d do next.]",
          },
        ],
      },
    ],
  },

  /* ─────────────── 3. Early-Stage Product & UX Advisory ─────────────── */
  // TODO: verify. Add the sector, engagement length and how you validated the prototype.
  {
    slug: "early-stage-product-ux-advisory",
    title: "Early-Stage Product & UX Advisory",
    period: "2025–2026",
    badge: "0-to-1 Product • Independent Consulting",
    summary:
      "Advising an early-stage product team from concept to clickable prototypes: competitor UX matrices, product scoping, core user flows and rapid interactive validation.",
    outcome:
      "Took a concept to a focused, validated MVP scope with a working prototype. [TODO: insert outcome]",
    tags: ["Product Discovery", "Competitive Analysis", "MVP Scoping", "Prototyping"],
    meta: [
      { label: "Role", value: "Independent Product & UX Consultant" },
      { label: "Client", value: "[TODO: e.g. pre-seed startup, sector]" },
      { label: "Timeline", value: "2025 – 2026" },
      { label: "Engagement", value: "[TODO: e.g. 8 weeks, part-time]" },
    ],
    cover: {
      alt: "Competitor matrix, user flows and prototype screens from the engagement",
      placeholder: "Overview: competitor matrix → user flows → prototype screens",
      hint: "1600 × 900 · PNG",
    },
    sections: [
      {
        id: "discovery",
        title: "Scope & Product Discovery",
        blocks: [
          {
            type: "paragraph",
            text: "The team arrived with a strong idea and a long feature list. My first job was to turn it into a product question we could test: who is this for, what job does it do, and what’s the smallest version that proves it?",
          },
          {
            type: "list",
            items: [
              "Stakeholder sessions to separate assumptions from evidence",
              "Competitor UX matrix across [TODO: N] products: onboarding, core flow, pricing and gaps",
              "A one-page product brief the whole team could align on",
            ],
          },
          {
            type: "media",
            media: {
              alt: "Competitor UX matrix",
              placeholder: "Competitor UX matrix (FigJam / Figma), anonymise if needed",
              hint: "1600 × 900 · PNG",
            },
          },
        ],
      },
      {
        id: "strategy",
        title: "UX Strategy & Prioritization",
        blocks: [
          {
            type: "paragraph",
            text: "With the landscape mapped, we prioritised by user value against build effort, and cut hard.",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              {
                title: "Define the core loop",
                text: "Identified the one flow the product had to nail and designed everything else to support it.",
              },
              {
                title: "Prioritise in the open",
                text: "Scored features on user value, effort and risk so cuts were explicit trade-offs, not opinions.",
              },
              {
                title: "Design the first session",
                text: "Mapped the first-run experience end to end, including empty states, so the MVP made sense on day one.",
              },
            ],
          },
        ],
      },
      {
        id: "prototyping",
        title: "Rapid Prototyping",
        blocks: [
          {
            type: "paragraph",
            text: "Instead of a static deck, I built clickable prototypes, and working ones where it mattered, so the team could test real interactions early.",
          },
          {
            type: "steps",
            items: [
              { title: "Low-fi flows", text: "Core user flows in Figma to agree on structure before visual detail." },
              { title: "Clickable prototype", text: "A high-fidelity Figma prototype of the core loop." },
              {
                title: "Working prototype",
                text: "Key interactions built in React and Tailwind with Claude Code, where static clicks couldn’t answer the question.",
              },
              {
                title: "Validate",
                text: "[TODO: How you tested, e.g. 5 moderated sessions with target users]. Findings fed straight back into scope.",
              },
            ],
          },
          {
            type: "media",
            media: {
              alt: "Prototype walkthrough",
              placeholder: "Prototype walkthrough GIF of the core loop",
              hint: "1600 × 900 · GIF",
            },
          },
        ],
      },
      {
        id: "takeaways",
        title: "Key Takeaways",
        blocks: [
          {
            type: "metrics",
            items: [
              { label: "Features → MVP scope", value: "[TODO: e.g. 24 → 7]" },
              { label: "Prototype test sessions", value: "[TODO: insert metric]" },
              { label: "Brief → working prototype", value: "[TODO: e.g. 3 weeks]" },
            ],
          },
          {
            type: "list",
            items: [
              "The most valuable deliverable was the scope we said no to.",
              "Working prototypes settle debates that static screens only prolong.",
              "[TODO: One specific takeaway from this engagement]",
            ],
          },
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
