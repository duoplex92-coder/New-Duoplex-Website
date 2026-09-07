import { ImageResponse } from "next/og";

export const alt =
  "Duoplex — AI Voice Agents, Workflow Automation, AI Search Optimization & Amazon Growth";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0f172a",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 34,
            color: "#34d399",
            fontWeight: 700,
            letterSpacing: 6,
          }}
        >
          DUOPLEX
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.15,
            maxWidth: 980,
          }}
        >
          Digitalize, Automate & Grow Your Business
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            color: "#94a3b8",
            maxWidth: 980,
            lineHeight: 1.4,
          }}
        >
          AI Voice Agents · Workflow Automation · AI Search Optimization (AEO) ·
          Amazon Growth
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 26,
            color: "#60a5fa",
          }}
        >
          www.duoplex.pro
        </div>
      </div>
    ),
    { ...size }
  );
}
