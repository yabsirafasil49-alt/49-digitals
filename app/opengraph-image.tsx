import { ImageResponse } from "next/og";

export const alt = "49 Digital — We build digital experiences that move businesses forward";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", background: "#070707", color: "#fff",
        padding: "66px 78px", position: "relative", overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}>
        <div style={{ position: "absolute", width: 720, height: 720, borderRadius: 720, border: "1px solid rgba(255,255,255,.12)", right: -105, top: -230, display: "flex" }} />
        <div style={{ position: "absolute", width: 560, height: 560, borderRadius: 560, border: "1px solid rgba(255,255,255,.09)", right: -25, top: -145, display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 23, letterSpacing: 8, textTransform: "uppercase" }}>
          <span style={{ fontFamily: "Georgia, serif", fontSize: 52, letterSpacing: -5 }}>49</span>
          <span>Digital</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 850 }}>
          <div style={{ display: "flex", fontSize: 17, letterSpacing: 5, color: "#aaa", marginBottom: 26 }}>INDEPENDENT DIGITAL STUDIO</div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Georgia, serif", fontSize: 83, lineHeight: 1.02, letterSpacing: -4 }}>
            <span>Digital experiences</span>
            <span style={{ color: "#a8a8a8", fontStyle: "italic" }}>that move business.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,.22)", paddingTop: 22, color: "#aaa", fontSize: 16, letterSpacing: 3 }}>
          <span>STRATEGY · DESIGN · DEVELOPMENT</span>
          <span>INDEPENDENT · BUILT WITH INTENTION</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
