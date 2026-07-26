"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { usePathname } from "next/navigation";
import { initGlobalScrollAnimations } from "@/lib/scrollAnimations";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Initializes site-wide scroll animations on every route change.
 * Mount once near the root (e.g. in layout via GlobalScrollAnimations).
 */
export function useGlobalScrollAnimations(): void {
  const pathname = usePathname();

  useGSAP(
    () => {
      let cleanup = () => {};
      let rafId = 0;

      const refresh = () => ScrollTrigger.refresh();

      // Defer until after the page tree is painted so querySelector finds all nodes.
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(() => {
          cleanup = initGlobalScrollAnimations(document.body);
          refresh();
        });
      });

      window.addEventListener("load", refresh);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("load", refresh);
        cleanup();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );
}
