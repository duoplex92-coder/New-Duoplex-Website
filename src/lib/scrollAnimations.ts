import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const INIT_ATTR = "data-scroll-anim-init";

type CleanupFn = () => void;

interface WordSplitResult {
  words: HTMLSpanElement[];
  restore: () => void;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function queryAll<T extends Element>(
  root: Document | Element,
  selector: string,
): T[] {
  const scope = root === document ? document : root;
  return Array.from(scope.querySelectorAll<T>(selector));
}

function splitIntoWords(element: HTMLElement): WordSplitResult {
  const originalHTML = element.innerHTML;
  const text = element.textContent ?? "";

  element.textContent = "";

  const words: HTMLSpanElement[] = [];
  const parts = text.split(/(\s+)/);

  for (const part of parts) {
    if (!part) continue;

    if (/^\s+$/.test(part)) {
      element.appendChild(document.createTextNode(part));
      continue;
    }

    const span = document.createElement("span");
    span.className = "scroll-anim-word";
    span.style.display = "inline-block";
    span.textContent = part;
    element.appendChild(span);
    words.push(span);
  }

  return {
    words,
    restore: () => {
      element.innerHTML = originalHTML;
    },
  };
}

function initBlurGridAnimations(root: Document | Element): void {
  queryAll<HTMLElement>(root, ".animate-blur-grid").forEach((container) => {
    if (container.hasAttribute(INIT_ATTR)) return;
    container.setAttribute(INIT_ATTR, "blur-grid");

    const children = Array.from(container.children);
    if (children.length === 0) return;

    gsap.set(children, {
      opacity: 0,
      filter: "blur(20px)",
      scale: 0.85,
    });

    gsap.to(children, {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      duration: 0.8,
      ease: "power2.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  });
}

function isNearPageBottom(element: HTMLElement): boolean {
  const bottom =
    element.getBoundingClientRect().bottom + window.scrollY;
  const docHeight = document.documentElement.scrollHeight;
  return docHeight - bottom < window.innerHeight * 0.75;
}

function getWordScrubScrollTrigger(element: HTMLElement) {
  const useExtended =
    element.classList.contains("animate-word-scrub-extended") ||
    isNearPageBottom(element);

  if (useExtended) {
    return {
      trigger: element,
      start: "top 90%",
      end: () => ScrollTrigger.maxScroll(window),
      extended: true,
    };
  }

  return {
    trigger: element,
    start: "top 75%",
    end: "bottom 40%",
    extended: false,
  };
}

function isSectionHeading(heading: HTMLElement): boolean {
  if (heading.closest("[data-no-word-scrub]")) return false;
  if (heading.closest("[data-dia-heading]")) return false;
  if (heading.querySelector("[data-dia-heading]")) return false;
  if (heading.closest(".animate-blur-grid")) return false;
  if (heading.closest("a")) return false;

  const tag = heading.tagName.toLowerCase();
  if (tag !== "h1" && tag !== "h2") return false;

  const card = heading.closest(".rounded-2xl");
  const grid = heading.closest(".grid");
  if (card && grid?.contains(card)) return false;

  return true;
}

function getWordScrubTargets(root: Document | Element): HTMLElement[] {
  const explicit = queryAll<HTMLElement>(root, ".animate-word-scrub");
  const headings = queryAll<HTMLElement>(root, "h1, h2").filter(isSectionHeading);

  return [...new Set([...explicit, ...headings])];
}

function initWordScrubAnimations(
  root: Document | Element,
  cleanups: CleanupFn[],
): void {
  getWordScrubTargets(root).forEach((element) => {
    if (element.hasAttribute(INIT_ATTR)) return;
    element.setAttribute(INIT_ATTR, "word-scrub");

    const { words, restore } = splitIntoWords(element);
    cleanups.push(restore);

    if (words.length === 0) return;

    gsap.set(words, { opacity: 0.15 });

    const { extended, ...scrollTrigger } = getWordScrubScrollTrigger(element);

    gsap
      .timeline({
        scrollTrigger: {
          ...scrollTrigger,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate(self) {
            if (!extended || self.progress >= 1) return;

            const maxScroll = ScrollTrigger.maxScroll(window);
            if (window.scrollY >= maxScroll - 10) {
              gsap.set(words, { opacity: 1 });
            }
          },
        },
      })
      .to(words, {
        opacity: 1,
        ease: "none",
        stagger: { amount: 1 },
      });
  });
}

function initSectionRevealAnimations(root: Document | Element): void {
  queryAll<HTMLElement>(root, ".animate-section-reveal").forEach((section) => {
    if (section.hasAttribute(INIT_ATTR)) return;
    section.setAttribute(INIT_ATTR, "section-reveal");

    const children = Array.from(section.children);
    if (children.length === 0) return;

    gsap.from(children, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      stagger: 0.12,
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  });
}

function clearInitMarkers(root: Document | Element): void {
  queryAll<HTMLElement>(root, `[${INIT_ATTR}]`).forEach((el) => {
    el.removeAttribute(INIT_ATTR);
  });
}

/**
 * Scans `root` for scroll-animation utility classes and wires up GSAP +
 * ScrollTrigger. Returns a cleanup function that reverts all tweens, kills
 * triggers, and restores any DOM mutations (e.g. word splits).
 */
export function initGlobalScrollAnimations(
  root: Document | Element = document,
): CleanupFn {
  if (typeof window === "undefined") {
    return () => {};
  }

  if (prefersReducedMotion()) {
    return () => {};
  }

  const domCleanups: CleanupFn[] = [];

  const ctx = gsap.context(() => {
    initBlurGridAnimations(root);
    initWordScrubAnimations(root, domCleanups);
    initSectionRevealAnimations(root);
  }, root);

  requestAnimationFrame(() => ScrollTrigger.refresh());

  return () => {
    ctx.revert();
    domCleanups.forEach((fn) => fn());
    clearInitMarkers(root);
  };
}
