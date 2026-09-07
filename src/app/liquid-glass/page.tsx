"use client";

import LiquidGlassCarousel from "@/components/LiquidGlassCarousel";

const projects = [
  {
    image: { src: "/images/work/apointify-bg.png", alt: "Apointify" },
    brand: "Apointify",
    description: "Clinic management that stops no-show revenue loss",
  },
  {
    image: { src: "/images/work/btrtec-bg.png", alt: "BTRtec" },
    brand: "BTRtec",
    description: "Smart-lock commerce for Canada and the USA",
  },
  {
    image: { src: "/images/work/grace-bg.png", alt: "Grace Family Acupuncture" },
    brand: "Grace Family Acupuncture",
    description: "A five-generation practice, fully online",
  },
  {
    image: { src: "/images/work/care-transport-bg.png", alt: "Care Transport Qatar" },
    brand: "Care Transport Qatar",
    description: "School fleet command center",
  },
];

export default function LiquidGlassPage() {
  return (
    <main className="h-dvh w-screen overflow-hidden bg-white">
      <LiquidGlassCarousel
        projects={projects}
        panelHeight={450}
        gap={12}
        glide={0.075}
        wheelSensitivity={1}
        snap
        snapDistance={60}
        snapDelay={120}
        speedShrink={60}
        lensShape="circle"
        lensRotation={65}
        lensWidth={0.565}
        lensHeight={1}
        lensX={0.5}
        lensY={0.5}
        dispersion={11}
        zoom={0}
        blur={0}
        glow={4.2}
        blueRing={6}
        blueColor="#009dff"
        shimmer
        rimWave={0.6}
        entryAnimation
        focusScale={1.18}
        background="#ffffff"
        foreground="#000000"
        showLabels
        showCursor
        font={{
          fontFamily: "Inter, sans-serif",
          fontSize: 16,
          fontWeight: 400,
          lineHeight: "1.25em",
        }}
        pixelRatio={2}
        style={{ width: "100%", height: "100%" }}
      />
    </main>
  );
}
