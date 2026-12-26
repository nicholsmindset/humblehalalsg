import { ImageResponse } from "next/og";
import { SITE, publicationCard } from "@/lib/seo";

export const size = { width: publicationCard.width, height: publicationCard.height };
export const contentType = "image/png";
export const alt = publicationCard.alt;

// Use the masthead's eight petals. Keep outlet-specific claims on the guides.
function Petals({ width }: { width: number }) {
  return (
    <svg width={width} height={width} viewBox="-20 -20 40 40">
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} transform={`rotate(${45 * i})`} cx="0" cy="-11.8" rx="3.9" ry="7.8" fill="#ddfa98" />
      ))}
    </svg>
  );
}

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        width: "100%", height: "100%", padding: "68px 76px",
        background: "#093f3d", color: "#ffffff", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", display: "flex", top: 92, right: -186 }}>
          <Petals width={510} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 51, fontWeight: 700, letterSpacing: -2 }}>
          <Petals width={58} />
          {SITE.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", color: "#ddfa98", fontSize: 24, letterSpacing: 5 }}>SINGAPORE</div>
          <div style={{ display: "flex", maxWidth: 674, lineHeight: 1.06, fontSize: 80, letterSpacing: -3, fontWeight: 700 }}>
            Halal food and Muslim life
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 29, borderTop: "1px solid #78a3a0", paddingTop: 20, width: 738 }}>
          humblehalal.com
        </div>
      </div>
    ),
    { ...size },
  );
}
