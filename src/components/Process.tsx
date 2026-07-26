"use client";

import { Compass, Layers, Rocket, Wrench } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { Ripple } from "@/components/ui/ripple";
import { BlurFade } from "@/components/ui/blur-fade";

const steps = [
  {
    icon: Compass,
    number: "01",
    title: "Discover",
    description:
      "We look at your business first — website, workflows, ads, and store — and show you exactly where sales and time are leaking.",
    from: "#60a5fa",
    to: "#2563eb",
    glowFrom: "#93c5fd",
    glowTo: "#2563eb",
  },
  {
    icon: Layers,
    number: "02",
    title: "Plan & Design",
    description:
      "You get a clear roadmap and real designs before anything is built — so you always know what's coming and why it matters.",
    from: "#34d399",
    to: "#059669",
    glowFrom: "#6ee7b7",
    glowTo: "#059669",
  },
  {
    icon: Wrench,
    number: "03",
    title: "Build & Automate",
    description:
      "We build your website, wire up the automations, and set up your campaigns — fast, tested, and measured against clear targets.",
    from: "#c4b5fd",
    to: "#7c3aed",
    glowFrom: "#ddd6fe",
    glowTo: "#7c3aed",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Grow",
    description:
      "Ads, listings, and funnels get tuned every week. What works gets more budget, what doesn't gets cut — so growth compounds.",
    from: "#60a5fa",
    to: "#059669",
    glowFrom: "#93c5fd",
    glowTo: "#059669",
  },
];

export function Process() {
  return (
    <section id="process" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <BlurFade delay={0.05} inView>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-duoplex-green">
              How we work
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              A simple process. Serious results.
            </h2>
            <p className="mt-6 text-gray-600">
              End-to-end ownership from start to finish — no juggling five vendors, no
              lost context, no surprises. Here&apos;s how we work.
            </p>
          </div>
        </BlurFade>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <BlurFade key={step.number} delay={0.1 + i * 0.08} inView>
                <MagicCard
                  mode="orb"
                  className="h-full rounded-2xl"
                  gradientFrom={step.from}
                  gradientTo={step.to}
                  glowFrom={step.glowFrom}
                  glowTo={step.glowTo}
                  glowSize={220}
                  glowBlur={45}
                  glowOpacity={0.1}
                >
                  <div className="relative overflow-hidden p-8">
                    <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 opacity-30">
                      <Ripple
                        mainCircleSize={40}
                        mainCircleOpacity={0.2}
                        numCircles={4}
                        className="mask-none"
                      />
                    </div>

                    <span className="relative z-10 text-5xl font-bold tracking-tight text-gray-100/90">
                      {step.number}
                    </span>
                    <div className="relative z-10 mt-6 flex h-11 w-11 items-center justify-center rounded-xl border border-charcoal-border bg-subtle">
                      <Icon className="h-5 w-5 text-duoplex-green" />
                    </div>
                    <h3 className="relative z-10 mt-5 text-lg font-bold">
                      {step.title}
                    </h3>
                    <p className="relative z-10 mt-3 text-sm leading-relaxed text-gray-600">
                      {step.description}
                    </p>

                    <BorderBeam
                      size={70}
                      duration={9}
                      delay={i * 0.5}
                      colorFrom={step.from}
                      colorTo={step.to}
                      borderWidth={1.5}
                    />
                  </div>
                </MagicCard>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
