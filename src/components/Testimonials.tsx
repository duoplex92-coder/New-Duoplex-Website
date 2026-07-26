"use client";

import { Quote } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurFade } from "@/components/ui/blur-fade";

const testimonials = [
  {
    quote:
      "Duoplex didn't just redesign our site — they rebuilt the entire pipeline behind it. Our ad spend finally converts, and leads reach sales in under a minute.",
    name: "Sara Whitfield",
    role: "Founder, Halcyon Home",
    initials: "SW",
    accent: "text-duoplex-blue",
    from: "#60a5fa",
    to: "#2563eb",
    glowFrom: "#93c5fd",
    glowTo: "#2563eb",
  },
  {
    quote:
      "The most technical team we've worked with. They speak design and infrastructure fluently, which meant no finger-pointing between vendors. ROAS is up 4.8x.",
    name: "Marcus Doyle",
    role: "Head of Growth, Meridian",
    initials: "MD",
    accent: "text-duoplex-green",
    from: "#34d399",
    to: "#059669",
    glowFrom: "#6ee7b7",
    glowTo: "#059669",
  },
  {
    quote:
      "They took over our Amazon store completely — listings, A+ Content, and PPC. Two months in, wasted ad spend was down by a third and sales kept climbing.",
    name: "Priya Nandan",
    role: "CMO, OKTANE",
    initials: "PN",
    accent: "text-orange-500",
    from: "#fdba74",
    to: "#ea580c",
    glowFrom: "#fed7aa",
    glowTo: "#ea580c",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <BlurFade delay={0.05} inView>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-duoplex-green">
              Client voices
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Teams that stopped guessing.
            </h2>
          </div>
        </BlurFade>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <BlurFade key={t.name} delay={0.1 + i * 0.1} inView>
              <MagicCard
                mode="orb"
                className="h-full rounded-2xl"
                gradientFrom={t.from}
                gradientTo={t.to}
                glowFrom={t.glowFrom}
                glowTo={t.glowTo}
                glowSize={260}
                glowBlur={50}
                glowOpacity={0.45}
              >
                <figure className="relative flex h-full flex-col overflow-hidden p-8">
                  <Quote className={`h-8 w-8 ${t.accent}`} />
                  <blockquote className="mt-6 flex-1 text-base leading-relaxed text-gray-700">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 border-t border-charcoal-border pt-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal-border bg-subtle text-sm font-semibold text-gray-600">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </figcaption>
                  <BorderBeam
                    size={90}
                    duration={11}
                    delay={i * 0.6}
                    colorFrom={t.from}
                    colorTo={t.to}
                    borderWidth={1.5}
                  />
                </figure>
              </MagicCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
