"use client";

import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { cn } from "@/lib/utils";

const DIA_COLORS = ["#60a5fa", "#2563eb", "#1d4ed8", "#93c5fd", "#3b82f6"];

type HeroHeadingProps = {
  text: string;
  className?: string;
  textColor?: string;
};

/**
 * Shared dia-text-reveal heading used across page heroes.
 * `data-dia-heading` tells the global GSAP word-scrub to skip this heading
 * (scrubbing would destroy the gradient reveal).
 */
export function HeroHeading({
  text,
  className,
  textColor = "#101010",
}: HeroHeadingProps) {
  return (
    <DiaTextReveal
      data-dia-heading=""
      text={text}
      textColor={textColor}
      colors={DIA_COLORS}
      className={cn("block w-full font-bold leading-[1.15]", className)}
      duration={1.6}
      delay={0.15}
      startOnView={false}
      once={false}
    />
  );
}
