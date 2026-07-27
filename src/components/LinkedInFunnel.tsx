"use client";

import {
  ArrowDown,
  CheckCircle2,
  MessageSquare,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Suspense } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Highlighter } from "@/components/ui/highlighter";
import { LinkedInLeadForm } from "@/components/LinkedInLeadForm";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const proofPoints = [
  { value: "2.4x", label: "Avg. conversion lift on redesigns" },
  { value: "60s", label: "Lead response with automation" },
  { value: "4.8x", label: "ROAS on rebuilt ad funnels" },
];

const steps = [
  {
    icon: MessageSquare,
    title: "Tell us your goal",
    description:
      "Two-minute form — what you need, budget, and timeline. No long RFP.",
  },
  {
    icon: Users,
    title: "Free strategy call",
    description:
      "30 minutes with a Duoplex specialist. We diagnose the bottleneck, not pitch slides.",
  },
  {
    icon: TrendingUp,
    title: "Clear next step",
    description:
      "You leave with a scoped plan — website, automation, ads, or Amazon — and honest pricing.",
  },
];

const fits = [
  "Your website looks fine but doesn't convert",
  "Leads go cold because follow-up is too slow",
  "Ad spend is up but sales aren't moving",
  "Your Amazon store needs listings, PPC, or full management",
  "You want one partner for design, build, and growth",
];

export function LinkedInFunnel() {
  const scrollToForm = () => {
    document
      .getElementById("linkedin-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background pt-32 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(10,102,194,0.08)_0%,_transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <BlurFade delay={0.05} inView>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/25 bg-[#0A66C2]/5 px-4 py-1.5">
              <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
              <span className="text-xs font-medium tracking-tight text-gray-600">
                For founders &amp; operators on LinkedIn
              </span>
            </div>
          </BlurFade>

          <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Turn your digital presence into{" "}
            <Highlighter
              action="underline"
              color="#0A66C2"
              strokeWidth={2.5}
              animationDuration={900}
              iterations={2}
              padding={2}
            >
              predictable revenue
            </Highlighter>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            Duoplex builds high-converting websites, automates lead follow-up,
            runs performance ads, and grows Amazon stores — one partner, measured
            by your sales.
          </p>

          <BlurFade delay={0.2} inView>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ShimmerButton
                onClick={scrollToForm}
                className="shadow-lg"
                background="linear-gradient(135deg, #0A66C2 0%, #004182 100%)"
                borderRadius="0.75rem"
                shimmerDuration="2.5s"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium tracking-tight">
                  Book free strategy call
                  <ArrowDown className="h-4 w-4" />
                </span>
              </ShimmerButton>
              <p className="text-sm text-gray-500">
                30 min · No obligation · Response within 1 hour
              </p>
            </div>
          </BlurFade>

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {proofPoints.map((point, i) => (
              <BlurFade key={point.label} delay={0.1 + i * 0.08} inView>
                <div className="rounded-2xl border border-charcoal-border bg-subtle px-6 py-5">
                  <p className="text-2xl font-bold text-foreground">
                    {point.value}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">{point.label}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Who this is for */}
      <section className="border-y border-charcoal-border bg-subtle py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-widest text-duoplex-green">
                Is this you?
              </p>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Built for businesses that are done guessing
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                If you found us on LinkedIn, you probably don&apos;t need another
                generic agency pitch. You need someone who can fix the leak —
                site, workflow, ads, or Amazon — and show it in numbers.
              </p>
            </div>
            <ul className="space-y-3">
              {fits.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-charcoal-border bg-background px-4 py-3 text-sm text-gray-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-duoplex-green" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="mb-3 text-center text-xs font-medium uppercase tracking-widest text-duoplex-blue">
            How it works
          </p>
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            LinkedIn → call → plan in under 48 hours
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <BlurFade key={step.title} delay={0.08 + i * 0.08} inView>
                <div className="relative h-full rounded-2xl border border-charcoal-border p-6">
                  <div className="mb-4 inline-flex rounded-xl bg-duoplex-blue/10 p-3">
                    <step.icon className="h-5 w-5 text-duoplex-blue" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-duoplex-blue">
              <Zap className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-widest">
                Start here
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Claim your free strategy call
            </h2>
            <p className="mt-3 text-gray-600">
              Fill the form → book a time → we show up prepared with ideas for
              your business.
            </p>
          </div>
          <Suspense fallback={null}>
            <LinkedInLeadForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
