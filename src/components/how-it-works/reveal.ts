"use client";

import { gsap, ScrollTrigger } from "@/lib/gsap";

const FROM: Record<string, gsap.TweenVars> = {
  bottom: { y: 100 },
  left: { x: -100 },
  right: { x: 100 },
  grow: { scale: 0.75 },
};

/**
 * Template reveal: opacity 0 + 100px slide -> rest, 1s power4.out, per-element
 * delay, fired once at "top 88%". Elements opt in with data-in="kind:delayMs".
 * Returns true when reduced motion is requested (everything is shown, no motion).
 */
export function initReveal(): boolean {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const els = gsap.utils.toArray<HTMLElement>("[data-in]");
  if (reduce) {
    gsap.set(els, { opacity: 1 });
    return true;
  }
  els.forEach((el) => {
    const [kind, delay] = el.dataset.in!.split(":");
    const tween = gsap.fromTo(
      el,
      { opacity: 0, ...FROM[kind] },
      {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power4.out",
        delay: Number(delay) / 1000,
        paused: true,
      },
    );
    ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => tween.play() });
  });
  return false;
}

/** Decorative icons bob +-15px (0.7s lead-in, then 1s linear yoyo legs). */
export function initFloat(sel = "[data-updown]", amp = 15) {
  gsap
    .timeline()
    .to(sel, { y: -amp, duration: 0.7, ease: "power1.out" })
    .to(sel, { y: amp, duration: 1, ease: "none", repeat: -1, yoyo: true });
}

export const IMG = "/images/";
