"use client";

import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { SparklesText } from "@/components/ui/sparkles-text";
import LiquidGlassCarousel from "@/components/LiquidGlassCarousel";

const projects = [
  {
    brand: "Apointify",
    description: "Stops revenue lost to no-shows",
    image: { src: "/images/work/apointify-bg.png", alt: "Apointify" },
  },
  {
    brand: "BTRtec",
    description: "Digitized smart-lock commerce",
    image: { src: "/images/work/btrtec-bg.png", alt: "BTRtec" },
  },
  {
    brand: "Grace Family Acupuncture",
    description: "Practice fully online",
    image: { src: "/images/work/grace-bg.png", alt: "Grace Family Acupuncture" },
  },
  {
    brand: "Care Transport Qatar",
    description: "School fleet command center",
    image: {
      src: "/images/work/care-transport-bg.png",
      alt: "Care Transport Qatar",
    },
  },
];

export function Work() {
  return (
    <section id="work" data-no-word-scrub className="overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <BlurFade delay={0.05} inView>
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-medium uppercase tracking-widest text-duoplex-green">
                Selected work
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Results we&apos;ve{" "}
                <SparklesText
                  className="inline-block text-3xl font-bold tracking-tight text-duoplex-green sm:text-4xl lg:text-5xl"
                  colors={{ first: "#f59e0b", second: "#ec4899" }}
                  sparklesCount={8}
                >
                  engineered.
                </SparklesText>
              </h2>
              <p className="mt-4 max-w-xl text-gray-600">
                Products and businesses we fully digitized — from SaaS platforms
                to commerce, clinics, and operations portals.
              </p>
            </div>
          </BlurFade>
          <BlurFade delay={0.15} inView>
            <a
              href="mailto:team@duoplex.pro?subject=Case%20Studies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-foreground"
            >
              Request full case studies
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </BlurFade>
        </div>
      </div>

      <div className="relative mt-12 h-[min(78vh,720px)] w-full">
        <LiquidGlassCarousel
          projects={projects}
          panelHeight={420}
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
      </div>
    </section>
  );
}
