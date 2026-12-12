import { ImageResponse } from "next/og";
import { hero, site } from "@/data/portfolio";

// Generated once at build time (required for the static export).
export const dynamic = "force-static";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview card (LinkedIn, Slack, X) generated at build time.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0a0b",
          color: "#ededef",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600 }}>
          {site.name}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 20,
              fontWeight: 400,
              color: "#a1a1aa",
              border: "1px solid #2e2e34",
              borderRadius: 999,
              padding: "6px 16px",
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#3dd68c" }} />
            {site.availability.label}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 22, letterSpacing: 3, color: "#82828c" }}>
            {hero.eyebrow.join(" • ").toUpperCase()}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 68, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
            {hero.headline.lead}&nbsp;<span style={{ color: "#82828c" }}>{hero.headline.emphasis}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
