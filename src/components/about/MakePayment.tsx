"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/* eslint-disable @next/next/no-img-element */

const options = [
  { src: "6751a5d8ee9c9a5ed76a429b_Group_20_2_.svg", w: 33, h: 27, label: "Track stock in real-time", max: "max-w-[160px]", delay: 0.5 },
  { src: "6751a5d55e65722087287599_Group_20_3_.svg", w: 27, h: 30, label: "Instant low-stock alerts", max: "max-w-[140px]", delay: 0.5 },
];

export default function MakePayment() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // IX2 slideInBottom (12% offset): 100px up, 1s outQuart, staggered delays.
      gsap.utils.toArray<HTMLElement>("[data-mp-in]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: Number(el.dataset.mpIn),
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      // IX2 a-71 "Payment Image Animation": image slides in from x:130% with rotateY -180deg.
      const img = root.current?.querySelector("[data-mp-image]");
      if (img) {
        gsap.set(img, { xPercent: 130, opacity: 0, rotationY: -180 });
        gsap
          .timeline({ scrollTrigger: { trigger: img, start: "top bottom", once: true } })
          .to(img, { xPercent: 0, rotationY: 0, duration: 1.2, ease: "power1.inOut" }, 0)
          .to(img, { opacity: 1, duration: 0.5, ease: "power1.inOut" }, 0);
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-[15px] pb-[120px] text-[17px] leading-[27px] max-lg:pt-2.5 max-lg:pb-[60px]">
      <div className="mx-auto max-w-[1210px]">
        <div className="relative grid grid-cols-2 items-center justify-between gap-[30px] xl:gap-[140px] max-lg:grid-cols-1 max-lg:gap-[50px]">
          <div className="overflow-hidden rounded-[20px] bg-[url('/images/673c8c15c1c5f4360d91f34d_Make_20payment_20gradient.webp')] bg-cover bg-center bg-no-repeat p-[30px] [perspective:3000px]">
            <img
              data-mp-image
              width={454.5}
              alt="card"
              src="/images/673d7d64f64a98520b02dedf_home_202_20hero_20_1_.webp"
              className="relative z-5 block h-full w-full max-w-full rounded-[20px] object-cover"
            />
          </div>

          <div>
            <div className="pb-[45px]">
              <h2
                data-mp-in="0.1"
                className="mt-0 mb-0 pb-5 font-display text-[35px] leading-[1.22] font-normal text-black capitalize xl:text-[45px] max-lg:pb-2.5 max-sm:text-[28px]"
              >
                Meet The Team Behind Stockogen
              </h2>
              <p data-mp-in="0.2" className="m-0 text-body">
                A passionate team of founders and engineers building simple, dependable software for growing businesses.
              </p>
            </div>

            <div className="overflow-hidden pb-[60px] xl:pb-[100px] max-lg:pb-[25px] max-sm:pb-[30px]">
              <div
                data-mp-in="0.3"
                className="flex items-center justify-start gap-2.5 pb-5 max-lg:pb-5 max-md:pb-2.5"
              >
                <div className="font-display text-[22px] leading-[1.4] text-black capitalize max-lg:text-[20px]">
                  Fardeen, Arihant, Arth & Praveen
                </div>
                <img src="/images/67493948720eea8d5d04ea6d_Arrow_201_20_2_.svg" alt="arrow" className="inline-block max-w-full align-middle" />
              </div>
              <p data-mp-in="0.4" className="m-0 text-body">
                Fardeen leads as Founder and CEO, with Arihant as Co-Founder and CEO, Arth as Co-Founder, and Praveen as Chief Operating Officer. Together they keep Stockogen focused on what businesses need.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-black/20 pt-[30px] max-lg:justify-start max-md:gap-5 max-sm:flex-col max-sm:items-start max-sm:justify-between">
              {options.map((o) => (
                <div key={o.label} data-mp-in={o.delay} className="flex items-center justify-start gap-5">
                  <div className="flex h-[60px] w-[60px] items-center justify-center rounded-lg bg-black">
                    <img src={`/images/${o.src}`} width={o.w} height={o.h} alt="icon" className="inline-block max-w-full align-middle" />
                  </div>
                  <div className={`font-display text-[20px] leading-[27px] text-black capitalize max-lg:text-[18px] ${o.max}`}>
                    {o.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
