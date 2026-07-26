"use client";

import Link from "next/link";
import {
  ArrowRight,
  Gauge,
  Layers,
  LineChart,
  Quote,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const differentiators = [
  {
    icon: Layers,
    title: "End-to-end delivery",
    description: "Design, engineering, and growth aligned on a single roadmap.",
  },
  {
    icon: Gauge,
    title: "Speed without rework",
    description: "Tight scopes, weekly ships, and no agency hand-off delays.",
  },
  {
    icon: LineChart,
    title: "Measured in revenue",
    description: "Every decision is tied to conversion, retention, or spend.",
  },
  {
    icon: ShieldCheck,
    title: "Built to last",
    description: "Clean systems your team can own long after launch.",
  },
];

const stats = [
  {
    value: 10,
    suffix: "+",
    label: "Years shipping digital products",
    icon: Zap,
  },
  {
    value: 40,
    suffix: "+",
    label: "Brands fully digitized",
    icon: Users,
  },
  {
    value: 2.4,
    suffix: "x",
    label: "Avg. conversion lift",
    decimals: 1,
    icon: TrendingUp,
  },
  {
    value: 84,
    suffix: "%",
    label: "Manual ops automated",
    icon: Gauge,
  },
];

export function ServiceShowcase({
  title = "Showcase your strengths",
  description = "Proof that fully integrated design, engineering, and growth compounds faster than siloed vendors.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-[#f7f8fc] py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-stretch gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="flex h-full flex-col justify-between gap-8">
          <BlurFade delay={0.05} inView>
            <p className="text-xs font-medium uppercase tracking-widest text-duoplex-blue">
              Why Duoplex
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-gray-600">
              {description}
            </p>
          </BlurFade>

          <div className="grid flex-1 auto-rows-fr gap-4 sm:grid-cols-2">
            {differentiators.map((item, i) => {
              const Icon = item.icon;
              return (
                <BlurFade key={item.title} delay={0.12 + i * 0.06} inView className="h-full">
                  <div className="group flex h-full flex-col gap-3.5 rounded-2xl border border-charcoal-border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-duoplex-blue transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </BlurFade>
              );
            })}
          </div>

          <BlurFade delay={0.36} inView>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <ShimmerButton
                onClick={() => {
                  window.location.href = "/start-project";
                }}
                background="linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
                borderRadius="0.85rem"
                shimmerDuration="2.4s"
                className="shadow-lg shadow-blue-500/20"
              >
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  Start a project
                  <ArrowRight className="h-4 w-4" />
                </span>
              </ShimmerButton>
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-slate-900 transition-colors hover:text-duoplex-blue"
              >
                See our work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </BlurFade>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <BlurFade delay={0.1} inView className="sm:col-span-2">
            <MagicCard
              className="rounded-2xl"
              gradientFrom="#60a5fa"
              gradientTo="#7c3aed"
              gradientColor="#eff6ff"
            >
              <div className="relative overflow-hidden p-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <Quote className="mt-4 h-6 w-6 text-duoplex-blue/40" />
                <p className="mt-3 text-sm leading-relaxed text-gray-700">
                  &ldquo;Duoplex rebuilt our entire pipeline — site, automation,
                  and ads. Our spend finally converts, and leads reach sales in
                  under a minute.&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white">
                    SW
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Sara Whitfield
                    </p>
                    <p className="text-xs text-gray-500">Founder, Halcyon Home</p>
                  </div>
                </div>
                <BorderBeam
                  size={90}
                  duration={10}
                  colorFrom="#60a5fa"
                  colorTo="#7c3aed"
                  borderWidth={1.25}
                />
              </div>
            </MagicCard>
          </BlurFade>

          <BlurFade delay={0.16} inView className="sm:col-span-2">
            <div className="rounded-2xl border border-charcoal-border bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    Growth signal
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    <NumberTicker value={42} />% rise in follow-ups
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-duoplex-green">
                  +42%
                </span>
              </div>
              <svg
                viewBox="0 0 320 80"
                className="mt-6 h-20 w-full"
                fill="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 60 C40 55, 60 40, 90 42 C120 44, 140 20, 170 24 C200 28, 220 12, 250 18 C280 24, 300 8, 320 10 L320 80 L0 80 Z"
                  fill="url(#chartFill)"
                />
                <path
                  d="M0 60 C40 55, 60 40, 90 42 C120 44, 140 20, 170 24 C200 28, 220 12, 250 18 C280 24, 300 8, 320 10"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </BlurFade>

          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <BlurFade key={stat.label} delay={0.2 + i * 0.06} inView>
                <div className="flex h-full items-center gap-3 rounded-2xl border border-charcoal-border bg-white p-4 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-duoplex-blue">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-lg font-bold text-slate-900">
                      <NumberTicker
                        value={stat.value}
                        decimalPlaces={stat.decimals ?? 0}
                      />
                      {stat.suffix}
                    </p>
                    <p className="text-xs leading-snug text-gray-500">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
