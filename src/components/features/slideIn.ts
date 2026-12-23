import { gsap } from "@/lib/gsap";

/**
 * Webflow IX2 "slideInBottom" on SCROLL_INTO_VIEW (offset 12%): 100px up + fade, 1s outQuart,
 * per-element delay. The trigger point is computed without the 100px start offset so it fires
 * exactly when the untransformed element reaches 88% of the viewport.
 */
export function slideIn(el: Element | null, delayMs: number) {
  if (!el) return;
  gsap.fromTo(
    el,
    { opacity: 0, y: 100 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: delayMs / 1000,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: () => `top ${window.innerHeight * 0.88 + 100}px`, once: true },
    },
  );
}


