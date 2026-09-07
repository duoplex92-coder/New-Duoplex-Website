import type { Metadata } from "next";
import {
  Compass,
  Gauge,
  Handshake,
  Layers,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FinalChoice } from "@/components/FinalChoice";
import { Footer } from "@/components/Footer";
import { HeroHeading } from "@/components/ui/hero-heading";

export const metadata: Metadata = {
  title: "About Us — Duoplex.pro",
  description:
    "Duoplex is the growth partner behind ambitious businesses — AI voice agents, workflow automation, AI search optimization, design, and Amazon growth, all measured by one number: your revenue.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: "About Us — Duoplex",
    description:
      "Duoplex is the growth partner behind ambitious businesses — AI voice agents, workflow automation, AI search optimization, design, and Amazon growth.",
  },
};

const values = [
  {
    icon: Gauge,
    title: "Your revenue is our scoreboard",
    description:
      "We don't measure success in mockups or reports. We measure it in sales made, leads answered, and hours handed back to you and your staff.",
  },
  {
    icon: Layers,
    title: "One accountable partner",
    description:
      "Design, engineering, marketing, and Amazon growth are fully integrated here. One partner, one plan, one number to call — nothing falls through the cracks.",
  },
  {
    icon: ShieldCheck,
    title: "Built to enterprise standards",
    description:
      "Your business runs on what we build. So we build it fast, secure, and resilient — systems that hold up on your biggest sales day, not just launch day.",
  },
  {
    icon: Compass,
    title: "No surprises, ever",
    description:
      "Fixed scope, transparent pricing, and honest timelines. You always know exactly what we're building, why we're building it, and when it ships.",
  },
];

const promises = [
  {
    number: "01",
    title: "If it doesn't grow your business, we won't build it.",
    description:
      "Every feature, page, and campaign has to answer one question first: how does this make you money or save you time?",
  },
  {
    number: "02",
    title: "We treat your budget like our own money.",
    description:
      "No padded hours, no vanity spend. Every dollar is tracked from click to sale, so you see exactly what your investment returns.",
  },
  {
    number: "03",
    title: "We stay until the numbers prove it worked.",
    description:
      "We don't disappear after launch. We monitor, optimize, and report — because a system that isn't improving is quietly falling behind.",
  },
];

const stats = [
  { value: "10+", label: "Years of digital experience" },
  { value: "16", label: "Services delivered in-house" },
  { value: "84%", label: "Ops automated" },
  { value: "60s", label: "Lead response time" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section
          data-no-word-scrub
          className="relative overflow-hidden border-b border-charcoal-border"
        >
          <div
            className="absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "linear-gradient(var(--charcoal-border) 1px, transparent 1px), linear-gradient(90deg, var(--charcoal-border) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage:
                "radial-gradient(ellipse 70% 70% at 50% 0%, black, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 70% at 50% 0%, black, transparent 75%)",
            }}
          />
          <div className="relative mx-auto max-w-3xl px-6 py-20 text-center lg:px-8">
            <p className="text-xs font-medium uppercase tracking-widest text-duoplex-green">
              About Us
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <HeroHeading text="We build the digital engine behind growing businesses." />
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
              Duoplex exists for one reason: to turn your online presence into
              your hardest-working salesperson — a website that wins trust,
              systems that never miss a lead, and marketing that pays for
              itself.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
          <div className="space-y-5 text-lg leading-relaxed text-gray-600">
            <p>
              You didn&apos;t start your business to fight with websites, chase
              cold leads, or decode ad dashboards. You started it to serve
              customers and grow. Yet every week we hear the same story from
              owners: money going into ads that don&apos;t convert, a website
              that doesn&apos;t reflect the quality of the business, and leads
              slipping away because nobody could reply fast enough.
            </p>
            <p>
              We built Duoplex to end that story. Design, engineering,
              marketing, and Amazon growth operate here as fully integrated
              divisions — one accountable partner instead of five disconnected
              vendors. When the same organization designs your website,
              automates your follow-up, and runs your ads, every piece works
              toward the same goal and nothing falls through the cracks.
            </p>
            <p>
              That&apos;s why businesses stay with us for years, not projects.
              Every decision we make is held against one question:{" "}
              <strong className="font-semibold text-foreground">
                did it grow your revenue or give you back your time?
              </strong>{" "}
              If the answer is no, we don&apos;t ship it.
            </p>
          </div>
        </section>

        {/* Big mission quote */}
        <section className="border-y border-charcoal-border bg-slate-900">
          <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-8">
            <Quote className="mx-auto h-8 w-8 text-duoplex-green" />
            <blockquote className="mt-6 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl lg:text-4xl">
              &ldquo;We don&apos;t celebrate the day your website launches. We
              celebrate the month it pays for itself.&rdquo;
            </blockquote>
            <p className="mt-6 text-sm font-medium uppercase tracking-widest text-slate-400">
              The Duoplex Principle
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-charcoal-border bg-subtle">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden px-6 md:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="py-10 text-center">
                <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-gray-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-duoplex-green">
              What we stand for
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              The standards behind every engagement
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-charcoal-border bg-background p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-charcoal-border bg-subtle">
                    <Icon className="h-5 w-5 text-duoplex-green" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Our promises */}
        <section className="border-t border-charcoal-border bg-subtle">
          <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-medium uppercase tracking-widest text-duoplex-green">
                Our promise to you
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Three commitments we make to every business owner
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {promises.map((promise) => (
                <div
                  key={promise.number}
                  className="relative overflow-hidden rounded-2xl border border-charcoal-border bg-background p-7 shadow-sm"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-3 right-4 text-[5rem] font-bold leading-none text-slate-900/[0.05]"
                  >
                    {promise.number}
                  </span>
                  <Handshake className="h-6 w-6 text-duoplex-green" />
                  <h3 className="mt-5 text-lg font-bold leading-snug">
                    {promise.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {promise.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-14 max-w-2xl text-center text-xl font-semibold leading-relaxed text-foreground">
              &ldquo;Great businesses deserve digital systems as serious as
              they are. Building them is all we do.&rdquo;
            </p>
          </div>
        </section>

        <FinalChoice />
      </main>
      <Footer />
    </>
  );
}
