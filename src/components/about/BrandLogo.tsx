"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const IMG = "/images/";

const LOGOS = [
  { src: "673c8b34828bbdede32aedf5_8RpIRQiWNAblBAALQdthHOvCKY_201_202.svg", alt: "social icon" },
  { src: "673c8b34828bbdede32aedfb_QklVPLNUOMIUrHkFTHB7mYULgpU_201_201.svg", alt: "brand logo" },
  { src: "673c8b34828bbdede32aedf4_5Yf7Nrex60MQhEbIPSKE6trehOs_201_201.svg", alt: "brand logo" },
  { src: "673c8b34828bbdede32aedfc_Group_201000001497.svg", alt: "brand logo" },
];

export default function BrandLogo() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Marquee: every strip slides 0 -> -100% of its own width, 10s linear, forever.
      gsap.fromTo(
        gsap.utils.toArray<HTMLElement>("[data-strip]"),
        { xPercent: 0 },
        { xPercent: -100, duration: 10, ease: "none", repeat: -1 },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="block pb-[120px] max-[991px]:pb-[70px]">
      <div>
        <div className="relative pb-10 max-[991px]:pb-[30px]">
          <div className="text-center font-display text-[20px] leading-[27px] text-black capitalize max-[991px]:text-[18px]">
            Trusted by 5K+ businesses &amp; store owners
          </div>
        </div>
        <div className="relative mx-auto flex max-w-[1820px] overflow-hidden opacity-30 min-[1440px]:opacity-50">
          {[0, 1, 2].map((n) => (
            <div key={n} data-strip className="flex flex-none items-center justify-center">
              {LOGOS.map((l) => (
                <div key={l.src} className="flex-none pr-[103px]">
                  <img src={`${IMG}${l.src}`} alt={l.alt} className="flex-none" />
                </div>
              ))}
            </div>
          ))}
          <div className="absolute inset-0 max-w-[300px] bg-[linear-gradient(97deg,#fff,#fff0)] min-[1440px]:max-w-[642px] max-[991px]:max-w-[100px]" />
          <div className="absolute inset-0 ml-auto max-w-[300px] bg-[linear-gradient(86deg,#0000,#fff)] min-[1440px]:max-w-[642px] max-[991px]:max-w-[100px]" />
        </div>
      </div>
    </section>
  );
}
