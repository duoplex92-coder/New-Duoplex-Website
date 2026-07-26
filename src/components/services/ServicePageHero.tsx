"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { BlurFade } from "@/components/ui/blur-fade";
import { HeroHeading } from "@/components/ui/hero-heading";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { getServiceIcon, type ServiceIconName } from "@/lib/service-icons";

gsap.registerPlugin(useGSAP);

type Crumb = { label: string; href?: string };

/**
 * Floating chips that surround the centered content.
 * `main: true` chips render the current service's icon; the rest use
 * complementary icons. `focus: false` chips are blurred to create depth.
 */
const FLOATING_CHIPS: {
  main?: boolean;
  iconName?: ServiceIconName;
  focus: boolean;
  size: "sm" | "md" | "lg";
  position: string;
  rotate: number;
}[] = [
  { main: true, focus: true, size: "lg", position: "left-[7%] top-[24%]", rotate: -8 },
  { iconName: "rocket", focus: true, size: "md", position: "right-[8%] top-[20%]", rotate: 10 },
  { iconName: "design", focus: false, size: "md", position: "left-[20%] top-[8%]", rotate: 12 },
  { iconName: "development", focus: false, size: "sm", position: "right-[22%] top-[6%]", rotate: -10 },
  { iconName: "marketing-growth", focus: true, size: "md", position: "left-[12%] bottom-[16%]", rotate: 6 },
  { main: true, focus: false, size: "sm", position: "right-[13%] bottom-[14%]", rotate: -6 },
  { iconName: "ai-design-automation", focus: false, size: "sm", position: "left-[4%] top-[58%]", rotate: -14 },
  { iconName: "compass", focus: true, size: "sm", position: "right-[4%] top-[55%]", rotate: 8 },
];

const CHIP_SIZES = {
  sm: { box: "h-11 w-11 rounded-xl", icon: "h-4.5 w-4.5" },
  md: { box: "h-14 w-14 rounded-2xl", icon: "h-6 w-6" },
  lg: { box: "h-[4.5rem] w-[4.5rem] rounded-[1.25rem]", icon: "h-8 w-8" },
};

export function ServicePageHero({
  crumbs,
  title,
  description,
  iconName = "design",
  accentText = "text-duoplex-blue",
  ctaLabel = "Get Started",
  ctaHref = "/start-project",
  secondaryLabel,
  secondaryHref,
}: {
  crumbs: Crumb[];
  title: string;
  description: string;
  iconName?: ServiceIconName | string;
  accentText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  const MainIcon = getServiceIcon(iconName);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>("[data-float-chip]").forEach((chip, i) => {
        gsap.to(chip, {
          y: gsap.utils.random(-14, -26),
          x: gsap.utils.random(-8, 8),
          rotation: `+=${gsap.utils.random(-6, 6)}`,
          duration: gsap.utils.random(2.6, 4.2),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: i * 0.18,
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      data-no-word-scrub
      className="relative overflow-hidden bg-[#f7f8fc]"
    >
      {/* Soft ambient glow behind the content */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-200/45 via-violet-200/25 to-cyan-200/35 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,235,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 75%)",
        }}
      />

      {/* Floating icon chips around the content */}
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
        {FLOATING_CHIPS.map((chip, i) => {
          const ChipIcon = chip.main ? MainIcon : getServiceIcon(chip.iconName ?? "design");
          const sizes = CHIP_SIZES[chip.size];
          return (
            <div
              key={i}
              data-float-chip
              className={`absolute ${chip.position} flex items-center justify-center border border-blue-100 bg-white/90 shadow-lg shadow-blue-500/10 backdrop-blur-sm ${sizes.box} ${
                chip.focus ? "" : "blur-[3px] opacity-50"
              }`}
              style={{ transform: `rotate(${chip.rotate}deg)` }}
            >
              <ChipIcon className={`${sizes.icon} ${accentText}`} strokeWidth={1.7} />
            </div>
          );
        })}
      </div>

      {/* Centered content */}
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center lg:py-32">
        <BlurFade delay={0.05} inView>
          <nav className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-gray-500">
            {crumbs.map((crumb, i) => (
              <span key={`${crumb.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-gray-400" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-foreground">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gray-700">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        </BlurFade>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
          <HeroHeading text={title} textColor="#0f172a" />
        </h1>

        <BlurFade delay={0.2} inView>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            {description}
          </p>
        </BlurFade>

        <BlurFade delay={0.28} inView>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <ShimmerButton
              onClick={() => {
                window.location.href = ctaHref;
              }}
              background="linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
              borderRadius="0.85rem"
              shimmerDuration="2.4s"
              className="shadow-lg shadow-blue-500/20"
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </span>
            </ShimmerButton>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-xl border border-charcoal-border bg-white px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-charcoal-light"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
