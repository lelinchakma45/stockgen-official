"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/* eslint-disable @next/next/no-img-element */

const DASH = "6749649d160439978d20f434_Group_201000001656.svg";
const CHECK = "6749649d160439978d20f435_check.svg";

const PLANS = ["Basic Support", "Pro Support", "Elite Support"];
const PRICES = ["$299", "$499", "$1999"];

// true = check, false = dash (Basic / Pro / Elite)
const FEATURES: { label: string; values: [boolean, boolean, boolean] }[] = [
  { label: "Automated email alerts", values: [false, true, true] },
  { label: "Custom invoice templates", values: [true, true, true] },
  { label: "Instant messaging support", values: [true, true, true] },
  { label: "Live low-stock notifications", values: [false, false, true] },
  { label: "Organize items and suppliers", values: [true, true, true] },
  { label: "Role-based access and security", values: [true, true, true] },
  { label: "API integration and custom branding", values: [false, false, true] },
  { label: "24/7 priority support", values: [false, false, true] },
];

const ROW = "grid grid-cols-[1fr_2fr] gap-[30px] border-b border-black/20 max-md:grid-cols-1 max-md:gap-4 max-md:pt-5";
const LEFT = "flex h-full items-center justify-start border-r border-black/20 max-lg:pr-5 max-md:justify-center max-md:border-r-0 max-md:pr-0";
const RIGHT = "flex items-center justify-around py-5 max-md:gap-5";

export default function PricingTable() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // IX2 slideInBottom (12% offset): 100px up, 1s outQuart; heading delay 100ms, table 200ms.
      gsap.utils.toArray<HTMLElement>("[data-pt-in]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: Number(el.dataset.ptIn),
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-[15px] text-[17px] leading-[27px] text-body">
      <div className="mx-auto max-w-[1230px]">
        <div className="max-w-[605px] pb-[50px] max-md:pb-0">
          <h2
            data-pt-in="0.1"
            className="m-0 font-display text-[35px] leading-[1.22] font-normal text-black capitalize xl:text-[45px] max-md:text-[28px]"
          >
            Discover the Best Plan for Your Stock and Billing Needs
          </h2>
        </div>

        <div data-pt-in="0.2">
          <div className={ROW}>
            <div className={LEFT} />
            <div className={`${RIGHT} pt-0`}>
              {PLANS.map((p) => (
                <div key={p}>
                  <div className="font-display text-[17px] leading-[27px] text-black capitalize xl:text-[18px]">{p}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={ROW}>
            <div className={LEFT}>
              <div>
                <div className="font-display text-[20px] leading-[1.4] text-black capitalize xl:text-[22px]">Features</div>
              </div>
            </div>
            <div className={RIGHT}>
              {PRICES.map((p) => (
                <div key={p} className="max-md:text-center">
                  <div className="font-display text-[35px] leading-[1.22] text-black capitalize xl:text-[45px] max-md:text-[28px]">{p}</div>
                  <div>Per Month</div>
                </div>
              ))}
            </div>
          </div>

          {FEATURES.map((f) => (
            <div key={f.label} className={ROW}>
              <div className={LEFT}>
                <div>
                  <div>{f.label}</div>
                </div>
              </div>
              <div className={`${RIGHT} py-10 max-md:py-5`}>
                {f.values.map((ok, i) =>
                  ok ? (
                    <img key={i} width={17} height={14} alt="check" src={`/images/${CHECK}`} className="block max-w-full" />
                  ) : (
                    <img key={i} width={22} height={3} alt="icon" src={`/images/${DASH}`} className="block max-w-full" />
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
