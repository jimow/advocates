import { ImageResponse } from "next/og";
import { SITE } from "@/lib/config";

export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Render on-demand at runtime (avoids a @vercel/og font-loading issue during
// static prerendering on some Node/Windows setups; works normally when deployed).
export const dynamic = "force-dynamic";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: "80px",
          background: "linear-gradient(135deg, #0a1a30 0%, #12305a 60%, #1b4178 100%)",
          color: "#fff", fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 30 }}>
          <div style={{
            width: 84, height: 84, borderRadius: 16, background: "#0d2240",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#d6b463", fontSize: 44, fontWeight: 700, border: "2px solid #c8a24a",
          }}>AK</div>
          <div style={{ fontSize: 26, color: "#c8a24a", letterSpacing: 4, textTransform: "uppercase" }}>
            Advocates · Nairobi, Kenya
          </div>
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
          Adan Kulow &amp; Associates Advocates
        </div>
        <div style={{ fontSize: 34, color: "#c4d0e6", marginTop: 24 }}>
          Exceptional Counsel, Measurable Results
        </div>
      </div>
    ),
    { ...size }
  );
}
