"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/* eslint-disable @next/next/no-img-element */

// CSS `ease` (cubic-bezier(.25,.1,.25,1)) as a GSAP ease function; Webflow IX2 uses it
// for scrubbed keyframe interpolation.
const cssEase = (t: number) => {
  const [x1, y1, x2, y2] = [0.25, 0.1, 0.25, 1];
  const bez = (a: number, b: number, s: number) => 3 * a * s * (1 - s) ** 2 + 3 * b * s ** 2 * (1 - s) + s ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (bez(x1, x2, mid) < t) lo = mid;
    else hi = mid;
  }
  return bez(y1, y2, (lo + hi) / 2);
};
type Segment = { text: string; highlight?: boolean };
type Review = { title: string; quote: Segment[]; name: string; role: string };

const reviews: Review[] = [
  {
    title: "Easy Stock Control",
    quote: [
      { text: "“Stockogen Made " },
      { text: "Inventory Tracking ", highlight: true },
      { text: "Effortless. I Always Know What's In Stock, " },
      { text: "Down To The Last Item.", highlight: true },
      { text: "”" },
    ],
    name: "Javi Rodri",
    role: "Startup Founder",
  },
  {
    title: "Simple Billing",
    quote: [
      { text: "“Billing Used To Eat My Evenings. Now " },
      { text: "Invoices Go Out", highlight: true },
      { text: " In Seconds And Stay Perfectly Organized!”" },
    ],
    name: "Alex Martin",
    role: "Digital Marketer",
  },
  {
    title: "Smooth POS",
    quote: [
      { text: "“The POS Is Fast And Clean, And Stock Updates Instantly After Every Sale." },
      { text: " Exactly What We Needed!", highlight: true },
      { text: " Setup Took Just Minutes.”" },
    ],
    name: "Ali Hughes",
    role: "Graphic Designer",
  },
  {
    title: "Clear Reports",
    quote: [
      { text: "“I Tried Several Tools, " },
      { text: "But Stockogen ", highlight: true },
      { text: "Stands Out For Its " },
      { text: "Simplicity And Clear Reports.", highlight: true },
      { text: " Support Replies Fast Too.”" },
    ],
    name: "Carlo Roberto",
    role: "Freelance Writer",
  },
];

export default function Review({ paddingBottom = false }: { paddingBottom?: boolean } = {}) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      const trackEl = track.current;
      if (!section || !trackEl) return;

      // IX2 "Home Review Animation" (SCROLL_INTO_VIEW on section): top border grows
      // 0 -> 100% width (1.5s ease), heading border grows in height (1s, delay 1s).
      gsap.fromTo(
        "[data-rv-topline]",
        { scaleX: 0, transformOrigin: "0% 50%" },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power1.inOut",
          scrollTrigger: { trigger: section, start: "top bottom", once: true },
        },
      );
      gsap.fromTo(
        "[data-rv-vline]",
        { scaleY: 0, transformOrigin: "50% 0%" },
        {
          scaleY: 1,
          duration: 1,
          delay: 1,
          ease: "power1.inOut",
          scrollTrigger: { trigger: section, start: "top bottom", once: true },
        },
      );

      // IX2 slideInBottom on the big heading: 100px up, 1s outQuart, 100ms delay, 12% offset.
      gsap.fromTo(
        "[data-rv-title]",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-rv-title]", start: "top 88%", once: true },
        },
      );

      const mm = gsap.matchMedia();

      mm.add("(min-width: 992px)", () => {
        // IX2 "Home One Review Wrapper": scroll-scrubbed (smoothing 80) over the whole
        // section pass; slider translateX 0% until 26%, then -11.5% at 80%.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
        tl.to(trackEl, { xPercent: 0, duration: 26 })
          .to(trackEl, { xPercent: -11.5, duration: 54, ease: cssEase })
          .to({}, { duration: 20 });

        // IX2 MOUSE_OVER / MOUSE_OUT / MOUSE_MOVE on the slider: the round "drag" button
        // scales+fades in (0.7s) on enter, vanishes instantly on leave and follows the
        // pointer (x -45%..45% of slider width, y -35%..35% of slider height).
        const dot = cursor.current;
        if (!dot) return;
        gsap.set(dot, { opacity: 0, scale: 0, x: 0, y: 0 });
        const target = (e: PointerEvent) => {
          const r = trackEl.getBoundingClientRect();
          const mx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          const my = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
          return { x: (-0.45 + 0.9 * mx) * r.width, y: (-0.35 + 0.7 * my) * r.height };
        };
        const onMove = (e: PointerEvent) => {
          gsap.to(dot, { ...target(e), duration: 0.9, ease: "power2.out", overwrite: "auto" });
        };
        const onEnter = (e: PointerEvent) => {
          gsap.set(dot, target(e));
          gsap.fromTo(
            dot,
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.7, ease: "power1.inOut", overwrite: "auto" },
          );
        };
        const onLeave = () => {
          gsap.killTweensOf(dot);
          gsap.set(dot, { opacity: 0, scale: 0 });
        };
        trackEl.addEventListener("pointermove", onMove);
        trackEl.addEventListener("pointerenter", onEnter);
        trackEl.addEventListener("pointerleave", onLeave);
        return () => {
          trackEl.removeEventListener("pointermove", onMove);
          trackEl.removeEventListener("pointerenter", onEnter);
          trackEl.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const cell =
    "h-[530px] w-[369px] flex-none border-r border-black/15 bg-white max-lg:h-full max-lg:w-auto max-lg:border-r-0 max-md:border-b max-md:border-black/20";

  return (
    <section
      data-sec="rv"
      ref={root}
      className={`relative h-[300vh] bg-white bg-[radial-gradient(circle_at_60%_25%,rgba(212,242,122,0.35),rgba(255,255,255,0)_14%),radial-gradient(circle_at_70%_20%,rgba(212,242,122,0.35),rgba(255,255,255,0)_16%)] px-[15px] text-[17px] leading-[27px] max-lg:h-auto ${
        paddingBottom ? "pb-[130px] max-lg:pb-5" : "max-lg:pb-[70px]"
      }`}
    >
      <div className="sticky top-0 overflow-hidden max-lg:static">
        <div className="mx-auto max-w-site">
          <div className="relative overflow-hidden pt-[110px] pb-10 max-lg:pt-[50px]">
            <h2
              data-rv-title
              className="my-0 max-w-[871px] text-center font-display text-[100px] leading-[110px] font-normal text-black capitalize max-lg:text-[80px] max-lg:leading-[90px] max-md:w-full max-md:text-[50px] max-md:leading-[55px] max-sm:text-[38px] max-sm:leading-[45px]"
            >
              Trusted By <span className="rounded-[12px] bg-lime px-3">25,000</span>+ Happy Businesses
            </h2>
            <div data-rv-vline className="absolute inset-y-0 right-0 z-1 w-px bg-black/15 max-lg:hidden" />
          </div>

          <div className="items-start justify-between">
            <div
              ref={track}
              className="relative -mr-[60vw] flex cursor-none items-start justify-start max-lg:mr-0 max-lg:grid max-lg:cursor-auto max-lg:grid-cols-2 max-lg:gap-4 max-md:grid-cols-1 max-md:gap-0"
            >
              <div className={`${cell} flex flex-col items-center justify-center border-l border-black/20 max-lg:border-l-0 max-md:py-10`}>
                <div className="flex flex-col items-center justify-center gap-5 pb-[60px]">
                  <h1 className="my-0 font-display text-[50px] leading-[1.16] font-normal text-black capitalize xl:text-[60px] max-lg:text-[45px] max-md:text-[35px]">
                    4.9
                  </h1>
                  <img src="/images/673c8c293fdeebf9abbc4fce_Group_201000001902.svg" alt="5 star rating" />
                  <p className="m-0">100+ Reviews</p>
                </div>
                <img src="/images/673c8c293fdeebf9abbc4fcf_Group_201009002123.svg" alt="Stockogen customer avatars" />
              </div>

              {reviews.map((r, i) => (
                <div
                  key={r.title + i}
                  className={`${cell} p-[40px_60px_40px_40px] max-lg:pr-10 max-md:p-5 ${
                    i === reviews.length - 1 ? "border-r-0" : ""
                  }`}
                >
                  <div className="flex h-[450px] flex-col items-start justify-between max-lg:h-full max-lg:w-full max-lg:gap-5">
                    <div className="max-lg:w-full">
                      <p className="m-0 pb-[45px] text-body uppercase max-lg:pb-5">{r.title}</p>
                      <div className="font-display text-[22px] leading-[1.4] text-body capitalize max-lg:text-[20px]">
                        {r.quote.map((s, j) =>
                          s.highlight ? (
                            <span key={j} className="text-black">
                              {s.text}
                            </span>
                          ) : (
                            s.text
                          ),
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="pb-2.5 font-display text-[22px] leading-[1.4] text-black capitalize max-lg:text-[20px]">
                        {r.name}
                      </div>
                      <div className="text-body">{r.role}</div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pointer-events-none absolute inset-0 z-5 flex items-center justify-center max-lg:hidden">
                <div
                  ref={cursor}
                  className="flex h-[120px] w-[120px] items-center justify-center rounded-full bg-lime opacity-0 min-[1440px]:h-[147px] min-[1440px]:w-[147px]"
                >
                  <img src="/images/6752b80e8f757cda3e6b953f_Group_201009002906.svg" className="brightness-0" width={54} height={26} alt="Next testimonial arrow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div data-rv-topline className="absolute inset-x-0 top-0 z-1 h-px bg-black/15" />
    </section>
  );
}
