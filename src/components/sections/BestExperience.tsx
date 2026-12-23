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
const imgClass =
  "relative z-5 block h-auto max-w-full rounded-[20px] object-cover shadow-[0_50px_100px_rgba(0,0,0,0.08)] max-lg:h-full max-lg:w-full";

// Mouse-parallax ranges from IX2 (a-63 / a-64): [x at 0%, x at 100%, y at 0%, y at 100%] in px.
const parallax: Record<string, [number, number, number, number]> = {
  "c1-a": [-10, 10, 0, 15],
  "c1-b": [25, -25, 25, -25],
  "c2-a": [-15, 15, 0, 10],
  "c2-b": [15, -15, 15, -15],
};

export default function BestExperience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      // IX2 slideInBottom on the heading: 100px up, 1s outQuart, 100ms delay, 12% offset.
      gsap.fromTo(
        "[data-be-heading]",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-be-heading]", start: "top 88%", once: true },
        },
      );

      // IX2 "Home There Box Animation": scroll-scrubbed (smoothing 50) over the section pass.
      // Card one rotates from -60deg, card two from +60deg, opacity 0 -> 1, finished at 50%.
      const tl = gsap.timeline({
        defaults: { ease: cssEase },
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      tl.fromTo("[data-be-card='1']", { rotation: -60, opacity: 0 }, { rotation: 0, opacity: 1, duration: 50 }, 0)
        .fromTo("[data-be-card='2']", { rotation: 60, opacity: 0 }, { rotation: 0, opacity: 1, duration: 50 }, 0)
        .to({}, { duration: 50 }, 50);

      // IX2 MOUSE_MOVE (element based, smoothing 90, resting 50%): images drift opposite ways.
      const cleanups: Array<() => void> = [];
      gsap.utils.toArray<HTMLElement>("[data-be-card]").forEach((card) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-be-par]", card);
        const apply = (mx: number, my: number, duration: number) => {
          items.forEach((el) => {
            const [x0, x1, y0, y1] = parallax[el.dataset.bePar as string];
            gsap.to(el, {
              x: x0 + (x1 - x0) * mx,
              y: y0 + (y1 - y0) * my,
              duration,
              ease: "power2.out",
              overwrite: "auto",
            });
          });
        };
        apply(0.5, 0.5, 0);
        const onMove = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          apply(
            Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
            Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
            0.9,
          );
        };
        const onLeave = () => apply(0.5, 0.5, 0.9);
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        });
      });
      return () => cleanups.forEach((fn) => fn());
    },
    { scope: root },
  );

  const card =
    "relative flex h-full min-h-[620px] flex-col items-center justify-between gap-[50px] overflow-hidden rounded-[20px] border border-black/15 bg-white bg-[url('/images/673d84491b7b88f45dba29eb_experince-bg.webp')] bg-cover bg-no-repeat pb-[30px] max-lg:min-h-0 max-lg:gap-[30px] max-lg:px-5 max-lg:py-10 max-lg:pb-2.5 max-md:h-auto max-md:px-10 max-md:pt-[30px] max-sm:h-full max-sm:px-5 max-sm:pt-5";
  const caption =
    "text-center font-display text-[22px] leading-[1.4] text-black capitalize max-lg:text-[20px]";

  return (
    <section
      data-sec="be"
      ref={root}
      className="overflow-hidden bg-white px-[15px] pt-[120px] pb-[130px] text-[17px] leading-[27px] max-lg:pt-[60px] max-lg:pb-[70px]"
    >
      <div className="mx-auto max-w-site">
        <div className="mx-auto max-w-[501px] pb-[70px] max-lg:pb-10">
          <h2
            data-be-heading
            className="my-0 text-center font-display text-[35px] leading-[1.22] font-normal text-black capitalize xl:text-[45px] max-md:text-[28px]"
          >
            Everything You Need, In Grasp
          </h2>
        </div>

        <div className="grid grid-cols-2 items-start gap-[30px] max-lg:grid-cols-1">
          <div data-be-card="1" className={card}>
            <div className="relative z-1 -mt-[25px] flex w-full flex-row items-center justify-center">
              <div data-be-par="c1-a">
                <img width={409} height={409} alt="Stockogen dashboard widget" src="/images/673d7d883d2886f0261e9b19_Faster_20card1.webp" className={imgClass} />
              </div>
              <div data-be-par="c1-b" className="-ml-[32%] max-lg:ml-0">
                <img width={242} height={242} alt="Stockogen dashboard widget" src="/images/67494c5ef779a0576208348a_Group_201009002305.webp" className={imgClass} />
              </div>
            </div>
            <div className="max-w-[465px] max-lg:w-full max-lg:max-w-none">
              <div className="mx-auto max-w-[360px] pb-[30px] max-md:pb-5">
                <div className={caption}>
                  Real-time Workflow Sync
                  <br /> &amp; Updates Across Every Store
                </div>
              </div>
            </div>
          </div>

          <div data-be-card="2" className={card}>
            <div className="relative z-1 -mt-[15px] flex max-h-[355px] w-full flex-col items-center justify-start max-lg:gap-5 max-md:max-h-[400px]">
              <div data-be-par="c2-a" className="-ml-[15%] max-lg:ml-0">
                <img width={349.5} height={349.5} alt="Stockogen dashboard widget" src="/images/673d84491b7b88f45dba29f0_Group_201009002195.webp" className={imgClass} />
              </div>
              <div data-be-par="c2-b" className="-mt-[9%] ml-20 max-lg:mt-0 max-lg:ml-0">
                <img width={328.5} height={328.5} alt="Team collaboration on Stockogen" src="/images/673c8b34828bbdede32aedf9_Group_201000001682.webp" className={imgClass} />
              </div>
            </div>
            <div className="max-w-[465px] max-lg:w-full max-lg:max-w-none">
              <div className="mx-auto max-w-[360px] pb-[30px] max-md:pb-5">
                <div className={caption}>
                  Smart Pricing For Every Stage, From $299/mo
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
