"use client";

import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BorderBeam } from "@/components/ui/border-beam";

export function ServiceCTA({
  title = "Ready to turn traffic into revenue?",
  description = "Tell us where you're stuck. We'll map a clear plan — no pitch decks, just execution.",
  ctaHref = "/start-project",
}: {
  title?: string;
  description?: string;
  ctaHref?: string;
}) {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <BlurFade delay={0.08} inView>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-950 px-6 py-16 text-center sm:px-12 sm:py-20">
            <div
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full opacity-80 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, #7c3aed 0%, #2563eb 35%, #059669 65%, transparent 75%)",
              }}
            />
            <div
              className="pointer-events-none absolute -bottom-10 right-24 h-48 w-48 rounded-full opacity-60 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, #22d3ee 0%, #6366f1 50%, transparent 70%)",
              }}
            />

            <div className="relative z-10 mx-auto mb-6 flex justify-center -space-x-2">
              {["SW", "MD", "PN", "DX"].map((initials, i) => (
                <div
                  key={initials}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-950 text-[10px] font-bold text-white"
                  style={{
                    background: [
                      "linear-gradient(135deg,#2563eb,#7c3aed)",
                      "linear-gradient(135deg,#059669,#2563eb)",
                      "linear-gradient(135deg,#7c3aed,#db2777)",
                      "linear-gradient(135deg,#0ea5e9,#059669)",
                    ][i],
                  }}
                >
                  {initials}
                </div>
              ))}
            </div>

            <h2 className="relative z-10 mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="relative z-10 mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              {description}
            </p>

            <div className="relative z-10 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ShimmerButton
                onClick={() => {
                  window.location.href = ctaHref;
                }}
                background="linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
                borderRadius="0.85rem"
                className="shadow-lg shadow-blue-500/30"
              >
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </span>
              </ShimmerButton>
              <a
                href="mailto:team@duoplex.pro?subject=Hello"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                Talk to us
              </a>
            </div>

            <BorderBeam
              size={140}
              duration={14}
              colorFrom="#60a5fa"
              colorTo="#34d399"
              borderWidth={1.5}
            />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
