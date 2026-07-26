import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StartProjectForm } from "@/components/StartProjectForm";

export const metadata: Metadata = {
  title: "Start a Project — Duoplex.pro",
  description:
    "Tell us about your project in two minutes — we'll identify the problem, then you pick a time for a free 30-minute strategy call.",
};

export default function StartProjectPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="relative overflow-hidden bg-subtle">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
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
          <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
            <Suspense fallback={null}>
              <StartProjectForm />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
