"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { HeroHeading } from "@/components/ui/hero-heading";
import { Highlighter } from "@/components/ui/highlighter";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

/** Matches HeroHeading: delay 0.15s + duration 1.6s + small buffer */
const REVEAL_THEN_HIGHLIGHT_MS = 1900;

export function Hero() {
  const [showUnderline, setShowUnderline] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowUnderline(true), REVEAL_THEN_HIGHLIGHT_MS);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden bg-background pt-40 pb-20"
      data-no-word-scrub
    >
      <div className="pointer-events-none absolute inset-0">
        <FlickeringGrid
          className="absolute inset-0 h-full w-full"
          squareSize={4}
          gridGap={6}
          flickerChance={0.28}
          color="rgb(147, 197, 253)"
          maxOpacity={0.35}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <BlurFade delay={0.05} inView>
            <div
              className={cn(
                "mb-8 inline-flex items-center gap-2 rounded-full border border-charcoal-border bg-white/80 px-4 py-1.5 backdrop-blur-sm",
              )}
            >
              <Sparkles className="h-3.5 w-3.5 text-duoplex-green" />
              <AnimatedShinyText className="mx-0 text-xs font-medium tracking-tight text-gray-600">
                Websites · Automation · Ads · Amazon
              </AnimatedShinyText>
            </div>
          </BlurFade>

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {!showUnderline ? (
              <HeroHeading text="We digitalize your business, automate the busywork, and grow your sales." />
            ) : (
              <>
                We digitalize your business,{" "}
                <Highlighter
                  action="underline"
                  color="#2563eb"
                  strokeWidth={2.5}
                  animationDuration={900}
                  iterations={2}
                  padding={2}
                  multiline={false}
                >
                  automate the busywork,
                </Highlighter>{" "}
                and grow your sales.
              </>
            )}
          </h1>

          <BlurFade delay={0.25} inView>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-600">
              A full-service partner for your whole growth journey: a website that wins
              trust, workflows that run themselves, performance ads that bring
              real buyers, and an Amazon store that sells around the clock.
            </p>
          </BlurFade>

          <BlurFade delay={0.35} inView>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ShimmerButton
                onClick={() => {
                  window.location.href = "/start-project";
                }}
                className="shadow-lg"
                background="linear-gradient(135deg, #101010 0%, #1e293b 100%)"
                borderRadius="0.75rem"
                shimmerDuration="2.5s"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium tracking-tight">
                  Start a project
                  <ArrowRight className="h-4 w-4" />
                </span>
              </ShimmerButton>
              <button
                onClick={() => scrollTo("work")}
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-charcoal-border bg-white/80 px-8 py-3.5 text-sm font-medium tracking-tight text-foreground backdrop-blur-sm transition-all duration-200 hover:bg-charcoal-light"
              >
                View our work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
