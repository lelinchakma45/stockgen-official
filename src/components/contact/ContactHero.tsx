"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const IMG = "/images/";

const BUBBLE = "block h-auto max-w-full rounded-full object-cover grayscale";

export default function ContactHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const els = gsap.utils.toArray<HTMLElement>("[data-in]");
      if (reduce) {
        gsap.set(els, { opacity: 1 });
        return;
      }

      // Webflow IX2 SCROLL_INTO_VIEW (offset 12%), 1s outQuart, per-element delay.
      els.forEach((el) => {
        const [kind, delay] = el.dataset.in!.split(":");
        const tween = gsap.fromTo(
          el,
          { opacity: 0, ...(kind === "grow" ? { scale: 0.75 } : { y: 100 }) },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power4.out",
            delay: Number(delay) / 1000,
            paused: true,
          },
        );
        ScrollTrigger.create({
          trigger: el.parentElement ?? el,
          start: "top 88%",
          once: true,
          onEnter: () => tween.play(),
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="px-[15px] pt-[130px] pb-[130px] text-[17px] leading-[27px] text-body max-[991px]:pt-20 max-[991px]:pb-[70px]"
    >
      <div className="mx-auto max-w-[1734px] rounded-[10px] bg-[url('/images/674d370981daa85bcd514282_Mask_20group_20_42_.webp')] bg-cover bg-center bg-no-repeat">
        <div className="mx-auto w-full max-w-site">
          <div className="relative mx-auto py-[200px] max-[991px]:py-[100px]">
            <div className="mx-auto max-w-[665px] min-[1280px]:max-w-[760px] max-[767px]:px-2.5">
              <div
                data-in="bottom:100"
                style={{ opacity: 0 }}
                className="text-center font-display tracking-[1px] text-black uppercase"
              >
                CONTACT US
              </div>
              <div className="pt-2.5">
                <h1
                  data-in="bottom:200"
                  style={{ opacity: 0 }}
                  className="m-0 pb-5 text-center font-display text-[50px] leading-[1.16] font-normal text-black capitalize max-[991px]:pb-2.5 max-[991px]:text-[45px] max-[767px]:text-[35px] min-[1280px]:text-[60px]"
                >
                  We&apos;re Here For You
                </h1>
              </div>
              <p
                data-in="bottom:300"
                style={{ opacity: 0 }}
                className="mx-auto my-0 max-w-[611px] text-center"
              >
                Questions about stock, billing or POS? Reach out and our team will help you get set up and running smoothly.
              </p>
            </div>

            <div className="absolute top-[18%] left-[15%] max-[991px]:hidden">
              <img
                data-in="grow:200"
                style={{ opacity: 0 }}
                width={65.5}
                height={64}
                alt="image"
                src={`${IMG}674d370981daa85bcd51428d_Ellipse_201121.webp`}
                className={BUBBLE}
              />
            </div>
            <div className="absolute top-[20%] right-[15%] max-[991px]:hidden">
              <img
                data-in="grow:400"
                style={{ opacity: 0 }}
                width={94.5}
                height={93}
                alt="image"
                src={`${IMG}674d370981daa85bcd51428b_Ellipse_201124.webp`}
                className={BUBBLE}
              />
            </div>
            <div className="absolute right-[4%] bottom-[18%] max-[991px]:hidden">
              <img
                data-in="grow:600"
                style={{ opacity: 0 }}
                width={71}
                height={70}
                alt="image"
                src={`${IMG}674d370981daa85bcd51428a_Ellipse_201120.webp`}
                className={BUBBLE}
              />
            </div>
            <div className="absolute bottom-[20%] left-[4%] max-[991px]:hidden">
              <img
                data-in="grow:500"
                style={{ opacity: 0 }}
                width={83.5}
                height={83}
                alt=""
                src={`${IMG}674d370981daa85bcd51428c_Ellipse_201123.webp`}
                className={BUBBLE}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
