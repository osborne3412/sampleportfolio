import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes a plain HTML/CSS/JS site to ./out,
  // which any static host can serve (Cloudflare Workers static assets,
  // Cloudflare Pages, Vercel, Netlify, GitHub Pages…). No Next.js server needed.
  // Note: Cache Components / Partial Prefetching aren't supported with static exports.
  output: "export",
  images: {
    // The default image optimizer needs a server; serve /public images as-is.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
