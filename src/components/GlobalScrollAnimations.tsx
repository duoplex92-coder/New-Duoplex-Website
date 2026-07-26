"use client";

import { useGlobalScrollAnimations } from "@/hooks/useGlobalScrollAnimations";

/**
 * Invisible client boundary that boots the global GSAP scroll system.
 * Add once in the root layout — no markup changes required elsewhere.
 */
export function GlobalScrollAnimations() {
  useGlobalScrollAnimations();
  return null;
}
