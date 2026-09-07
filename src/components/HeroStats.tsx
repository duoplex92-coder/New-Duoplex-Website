"use client";

import { NumberTicker } from "@/components/ui/number-ticker";
import { Marquee } from "@/components/ui/marquee";
import { BlurFade } from "@/components/ui/blur-fade";

const stats = [
  { value: 10, suffix: "+", label: "Years of digital experience", decimals: 0 },
  { value: 2.4, suffix: "x", label: "Avg. conversion lift", decimals: 1 },
  { value: 84, suffix: "%", label: "Ops automated", decimals: 0 },
  { value: 60, suffix: "s", label: "Lead response time", decimals: 0 },
];

const disciplines = [
  "Website Design & Build",
  "AI Voice Agents",
  "Workflow Automation",
  "AI Agents",
  "AI Search Optimization (AEO)",
  "Amazon PPC & Listings",
  "E-Commerce Growth",
];

export function HeroStats() {
  return (
    <section className="pt-20 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <BlurFade delay={0.1} inView>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-charcoal-border bg-charcoal-border md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-background px-6 py-8 text-center"
              >
                <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  <NumberTicker
                    value={stat.value}
                    decimalPlaces={stat.decimals}
                    className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                  />
                  {stat.suffix}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-gray-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>

      <div className="relative mt-20 overflow-hidden border-y border-charcoal-border py-2">
        <Marquee pauseOnHover className="[--duration:32s] [--gap:2rem]">
          {disciplines.map((item) => (
            <div key={item} className="flex items-center gap-8">
              <span className="whitespace-nowrap text-sm font-medium uppercase tracking-widest text-gray-400">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-charcoal-border" />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
