"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/* eslint-disable @next/next/no-img-element */

// CSS `ease` as a GSAP ease function (IX2 scrubbed keyframe interpolation).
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
  "inline-block h-auto max-w-full align-middle rounded-[20px] object-cover shadow-[0_30px_70px_rgba(0,0,0,0.08)] max-lg:h-full max-lg:w-full";

export default function AboutExperience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      gsap.fromTo(
        "[data-ae-heading]",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-ae-heading]", start: "top 88%", once: true },
        },
      );

      // IX2 a-81 "About Scroll Animation": scrubbed, cards rotate in from -25/+25deg, finished at 50%.
      // Not applied on tablet/mobile (<= 991px), as in the original.
      gsap.matchMedia().add("(min-width: 992px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: cssEase },
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.9 },
        });
        tl.fromTo("[data-ae-card='1']", { rotation: -25, opacity: 0 }, { rotation: 0, opacity: 1, duration: 50 }, 0)
          .fromTo("[data-ae-card='2']", { rotation: 25, opacity: 0 }, { rotation: 0, opacity: 1, duration: 50 }, 0)
          .to({}, { duration: 50 }, 50);
      });
    },
    { scope: root },
  );

  const card =
    "flex h-full max-h-[620px] flex-col items-center justify-between gap-[50px] overflow-hidden rounded-[20px] bg-white pt-[60px] shadow-[0_76px_112.5px_rgba(0,0,0,0.03)] max-lg:max-h-none max-lg:gap-0 max-md:h-auto max-md:px-10 max-md:pt-[30px] max-sm:h-full max-sm:px-5 max-sm:pt-5";
  const caption =
    "mx-auto max-w-[360px] pb-[30px] max-md:pb-5";
  const captionText =
    "text-center font-display text-[22px] leading-[1.4] text-black capitalize max-lg:text-[20px]";

  return (
    <section
      data-sec="about-exp"
      ref={root}
      className="overflow-hidden bg-white bg-[radial-gradient(circle,rgba(212,242,122,0.15),rgba(255,255,255,0)_44%),radial-gradient(circle_at_40%,rgba(212,242,122,0.2),rgba(255,255,255,0)_31%)] px-[15px] pt-0 pb-[130px] text-[17px] leading-[27px] min-[1920px]:bg-[radial-gradient(circle,rgba(212,242,122,0.15),rgba(255,255,255,0)_34%),radial-gradient(circle_at_40%,rgba(212,242,122,0.2),rgba(255,255,255,0)_31%)] max-lg:bg-[radial-gradient(circle_at_50%_40%,rgba(212,242,122,0.15),rgba(255,255,255,0)_69%)] max-lg:pb-[70px]"
    >
      <div className="mx-auto max-w-site">
        <div className="mx-auto max-w-[501px] pb-[70px] max-lg:pb-10">
          <h2
            data-ae-heading
            className="my-0 text-center font-display text-[35px] leading-[1.22] font-normal text-black capitalize xl:text-[45px] max-md:text-[28px]"
          >
            Feel The Best Experience With Stockogen
          </h2>
        </div>

        <div className="grid grid-cols-2 items-start gap-[30px] max-lg:grid-cols-1">
          <div data-ae-card="1" className={`${card} origin-bottom-right max-lg:pb-10 max-lg:px-5`}>
            <div className="max-lg:w-full">
              <div className={caption}>
                <div className={captionText}>Track Every Item With Smart Inventory Management</div>
              </div>
            </div>
            <div className="relative z-1 flex w-full flex-row items-center justify-center">
              <div className="max-lg:min-w-0 max-lg:flex-1">
                <img width={409} alt="image" src="/images/673d7d883d2886f0261e9b1e_Faster_20card5.webp" className={imgClass} />
              </div>
              <div className="absolute top-[-9%] right-[9%] z-5 max-lg:relative max-lg:right-0 max-lg:-ml-10 max-lg:w-[57.1%] max-sm:w-[59.7%] max-lg:flex-none">
                <img width={242} alt="image" src="/images/673d7d883d2886f0261e9b24_Faster_20card6.webp" className={imgClass} />
              </div>
            </div>
          </div>

          <div data-ae-card="2" className={`${card} origin-bottom-left`}>
            <div className="max-lg:w-full">
              <div className={caption}>
                <div className={captionText}>Bill Faster With Built-in POS And GST-Ready Invoices</div>
              </div>
            </div>
            <div className="relative flex w-full flex-col items-center justify-center gap-5 max-lg:px-5 max-md:px-0">
              <img width={391.5} alt="image" src="/images/674939bdff2d55c24166c63e_Tab_202.webp" className={imgClass} />
              <img width={392} alt="image" src="/images/674939bdff2d55c24166c63b_Table_201.webp" className={imgClass} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
