import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Work } from "@/components/Work";
import { ProofMatrix } from "@/components/ProofMatrix";
import { FinalChoice } from "@/components/FinalChoice";
import { Footer } from "@/components/Footer";
import { HeroHeading } from "@/components/ui/hero-heading";

export const metadata: Metadata = {
  title: "Portfolio — Duoplex.pro",
  description:
    "Selected work from Duoplex — conversion engineering, automation, and paid growth projects with measurable results.",
};

export default function PortfolioPage() {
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
          <div className="relative mx-auto max-w-5xl px-6 py-20 text-center lg:px-8">
            <p className="text-xs font-medium uppercase tracking-widest text-duoplex-green">
              Portfolio
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <HeroHeading text="Work that moves the numbers." />
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
              A selection of the products, funnels, and growth systems we&apos;ve
              engineered — each measured by real business outcomes, not vanity
              metrics.
            </p>
          </div>
        </section>

        <Work />
        <ProofMatrix />
        <FinalChoice />
      </main>
      <Footer />
    </>
  );
}
