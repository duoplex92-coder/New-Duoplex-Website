"use client";

import { ArrowUpRight, Bot, Monitor, ScanSearch, Store } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { Ripple } from "@/components/ui/ripple";
import { BlurFade } from "@/components/ui/blur-fade";
import { Highlighter } from "@/components/ui/highlighter";

const services = [
  {
    number: "01",
    icon: Monitor,
    title: "Digitalize Your Business",
    subtitle: "Websites & Digital Products",
    description:
      "A fast, modern website that makes people trust you in seconds — designed around how your customers actually buy, not around a template.",
    capabilities: [
      "Custom design, zero templates",
      "Loads in under 1.5 seconds",
      "Mobile-first & SEO-ready",
      "Built to convert visitors",
    ],
    accent: "text-duoplex-blue",
    gradientFrom: "#60a5fa",
    gradientTo: "#2563eb",
    gradientColor: "#dbeafe",
    glowFrom: "#93c5fd",
    glowTo: "#2563eb",
  },
  {
    number: "02",
    icon: Bot,
    title: "Never Miss a Customer",
    subtitle: "AI Voice Agents & Automation",
    description:
      "An AI receptionist answers every call 24/7, books the appointment, and logs the lead — while automated workflows handle the follow-ups, reviews, and busywork behind it.",
    capabilities: [
      "AI receptionists answer 24/7",
      "Leads answered in 60 seconds",
      "CRM & tool integrations",
      "Hours of manual work removed",
    ],
    accent: "text-duoplex-green",
    gradientFrom: "#34d399",
    gradientTo: "#059669",
    gradientColor: "#d1fae5",
    glowFrom: "#6ee7b7",
    glowTo: "#059669",
  },
  {
    number: "03",
    icon: ScanSearch,
    title: "Get Found in AI Search",
    subtitle: "AEO & Growth Marketing",
    description:
      "Your buyers now ask ChatGPT and Google AI who to hire. We make AI engines cite your brand — then turn that visibility into sales with optimized funnels and AI-made creative.",
    capabilities: [
      "Cited by ChatGPT & AI Overviews",
      "30-day AI Visibility Audit",
      "Funnel & conversion optimization",
      "AI-generated video creative",
    ],
    accent: "text-purple-500",
    gradientFrom: "#c4b5fd",
    gradientTo: "#7c3aed",
    gradientColor: "#ede9fe",
    glowFrom: "#ddd6fe",
    glowTo: "#7c3aed",
  },
  {
    number: "04",
    icon: Store,
    title: "Sell More on Amazon",
    subtitle: "Amazon Growth Services",
    description:
      "Your Amazon store, run end to end — listings that rank on page one, PPC that pays for itself, and account management that keeps sales flowing.",
    capabilities: [
      "Listing & A+ Content optimization",
      "Amazon PPC management",
      "Full account management",
      "Launch & ranking strategy",
    ],
    accent: "text-orange-500",
    gradientFrom: "#fdba74",
    gradientTo: "#ea580c",
    gradientColor: "#ffedd5",
    glowFrom: "#fed7aa",
    glowTo: "#ea580c",
  },
];

export function Services() {
  return (
    <section id="services" data-no-word-scrub className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <BlurFade delay={0.05} inView>
              <p className="mb-4 text-xs font-medium uppercase tracking-widest text-duoplex-green">
                What we do
              </p>
            </BlurFade>
            {/* Highlighter sits outside BlurFade so rough-notation positions correctly */}
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Four services, one goal:
              <br />
              <Highlighter
                action="highlight"
                color="#60a5fa"
                strokeWidth={2.5}
                animationDuration={900}
                iterations={2}
                padding={4}
                isView
              >
                your growth
              </Highlighter>
              .
            </h2>
          </div>
          <BlurFade delay={0.15} inView>
            <p className="max-w-md text-gray-600">
              Most agencies do one piece and disappear. We stay for the whole
              journey — build your digital presence, put AI to work answering
              calls and busywork, and bring you customers through AI search and
              Amazon. All fully integrated.
            </p>
          </BlurFade>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <BlurFade key={service.number} delay={0.1 + i * 0.1} inView>
                <MagicCard
                  mode="orb"
                  className="h-full rounded-2xl"
                  gradientFrom={service.gradientFrom}
                  gradientTo={service.gradientTo}
                  glowFrom={service.glowFrom}
                  glowTo={service.glowTo}
                  glowSize={280}
                  glowBlur={50}
                  glowOpacity={0.1}
                >
                  <div className="relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
                    <div className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 opacity-40">
                      <Ripple
                        mainCircleSize={48}
                        mainCircleOpacity={0.18}
                        numCircles={5}
                        className="mask-none"
                      />
                    </div>

                    <div className="mb-5 flex items-center justify-between">
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-charcoal-border bg-subtle">
                        <Icon className={`h-5 w-5 ${service.accent}`} />
                      </div>
                      <span className="font-mono text-sm text-gray-400">
                        {service.number}
                      </span>
                    </div>

                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      {service.subtitle}
                    </p>
                    <h3 className="mt-2 text-xl font-bold">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">
                      {service.description}
                    </p>

                    <ul className="mt-5 grid gap-x-6 gap-y-2.5 border-t border-charcoal-border pt-5 sm:grid-cols-2">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2.5 text-sm text-gray-700"
                        >
                          <span
                            className={`h-1 w-1 shrink-0 rounded-full bg-current ${service.accent}`}
                          />
                          {cap}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="/core-services"
                      className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-300 hover:gap-3 ${service.accent}`}
                    >
                      Explore capabilities
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <BorderBeam
                      size={80}
                      duration={8}
                      colorFrom={service.gradientFrom}
                      colorTo={service.gradientTo}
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
