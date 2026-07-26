"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { DotPattern } from "@/components/ui/dot-pattern";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Highlighter } from "@/components/ui/highlighter";
import { cn } from "@/lib/utils";

export function FinalChoice() {
  return (
    <section id="final-choice" data-no-word-scrub className="py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-charcoal-border bg-subtle px-6 py-20 text-center">
          <DotPattern
            className={cn(
              "absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_100%,black,transparent)]",
            )}
            width={24}
            height={24}
            cr={1.2}
            glow
          />
          <BorderBeam
            size={140}
            duration={12}
            colorFrom="#2563eb"
            colorTo="#059669"
            borderWidth={2}
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <BlurFade delay={0.05} inView>
              <p className="mb-4 text-xs font-medium uppercase tracking-widest text-duoplex-green">
                Let&apos;s build
              </p>
            </BlurFade>

            {/* Highlighter must not sit inside BlurFade — motion transforms
                break rough-notation SVG positioning. */}
            <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Ready to{" "}
              <Highlighter
                action="highlight"
                color="#60a5fa"
                strokeWidth={2.5}
                animationDuration={900}
                iterations={2}
                padding={4}
                isView
              >
                grow without
              </Highlighter>{" "}
              the{" "}
              <Highlighter
                action="highlight"
                color="#4ade80"
                strokeWidth={2.5}
                animationDuration={900}
                iterations={2}
                padding={4}
                isView
              >
                guesswork
              </Highlighter>
              ?
            </h2>

            <BlurFade delay={0.15} inView>
              <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-600">
                Tell us where you&apos;re stuck. We&apos;ll review your
                website, workflows, ads — even your Amazon store — and send
                you a clear, honest plan of what to fix first. Free, no
                pressure, no pitch decks.
              </p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <ShimmerButton
                  className="shadow-lg"
                  background="linear-gradient(135deg, #101010 0%, #1e293b 100%)"
                  borderRadius="0.75rem"
                  shimmerDuration="2.5s"
                  onClick={() => {
                    window.location.href = "/start-project";
                  }}
                >
                  <span className="inline-flex items-center gap-2 text-base font-medium">
                    Start a project
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </ShimmerButton>
                <Button
                  variant="outline"
                  showArrow={false}
                  className="text-base !px-10 !py-4"
                  onClick={() => {
                    window.location.href =
                      "mailto:team@duoplex.pro?subject=Hello";
                  }}
                >
                  team@duoplex.pro
                </Button>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
