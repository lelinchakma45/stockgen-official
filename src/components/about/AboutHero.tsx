"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { FlipButton } from "@/components/layout/Header";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const IMG = "/images/";

const BOX =
  "absolute rounded-[20px] border border-[#fff3] bg-[#fff3] p-[5px] backdrop-blur-[51px] max-[991px]:static";
const PIC = "z-5 block h-auto max-w-full rounded-[20px] object-cover max-[991px]:w-full!";

export default function AboutHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const els = gsap.utils.toArray<HTMLElement>("[data-in]");
      if (reduce) {
        gsap.set(els, { opacity: 1 });
        return;
      }

      // Webflow IX2 SCROLL_INTO_VIEW (offset 12%), 1s outQuart, per-element delay.
      const FROM: Record<string, gsap.TweenVars> = {
        bottom: { y: 100 },
        left: { x: -100 },
        right: { x: 100 },
        grow: { scale: 0.75 },
      };
      els.forEach((el) => {
        const [kind, delay] = el.dataset.in!.split(":");
        const tween = gsap.fromTo(
          el,
          { opacity: 0, ...FROM[kind] },
          {
            opacity: 1,
            y: 0,
            x: 0,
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

      // Decorative element bobs +-15px (1s linear legs, yoyo).
      gsap
        .timeline()
        .to("[data-updown]", { y: -15, duration: 0.7, ease: "power1.out" })
        .to("[data-updown]", { y: 15, duration: 1, ease: "none", repeat: -1, yoyo: true });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="bg-[radial-gradient(circle,#d4f27a59,#fff0_40%),radial-gradient(circle_at_60%_45%,#d4f27a40,#fff0_31%)] px-[15px] pt-[130px] pb-[120px] max-[991px]:pt-[110px] max-[991px]:pb-[65px] max-[767px]:bg-none"
    >
      <div className="mx-auto w-full max-w-site">
        <div className="grid grid-cols-2 items-center gap-[50px] max-[991px]:grid-cols-1 max-[991px]:gap-[30px]">
          {/* ---------- text ---------- */}
          <div>
            <div
              data-in="bottom:100"
              style={{ opacity: 0 }}
              className="font-display text-[14px] leading-[27px] tracking-[1px] text-black"
            >
              ABOUT STOCKOGEN
            </div>
            <div className="pt-[10px]">
              <h1
                data-in="bottom:200"
                style={{ opacity: 0 }}
                className="m-0 pb-5 font-display text-[50px] leading-[1.16] font-normal text-black capitalize min-[1280px]:text-[60px] max-[991px]:pb-[10px] max-[991px]:text-[45px] max-[767px]:text-[35px]"
              >
                Helping Businesses Simplify Stock, Sales &amp; Billing
              </h1>
            </div>
            <p
              data-in="bottom:300"
              style={{ opacity: 0 }}
              className="m-0 max-w-[520px] text-[17px] leading-[27px] text-body max-[991px]:max-w-full"
            >
              Stockogen brings inventory, billing and POS together in one simple platform, so you can spend less time on spreadsheets and more time growing your business.
            </p>
            <div className="pt-10 pb-20 max-[991px]:pb-10 max-[767px]:py-5">
              <div
                data-in="bottom:400"
                style={{ opacity: 0 }}
                className="flex items-center justify-start gap-[15px] min-[1440px]:gap-3 max-[479px]:flex-col max-[479px]:items-start max-[479px]:justify-center"
              >
                <FlipButton
                  href="https://www.apple.com/in/app-store/"
                  label="App Store"
                  icon={`${IMG}674aae824ab1892c07c98f4f_apple-logo-icon-1661x2048-8adk63j7_201_402x.webp`}
                  tone="dark"
                />
                <FlipButton
                  href="https://play.google.com/store/games?hl=en&pli=1"
                  label="Google Play"
                  icon={`${IMG}674fd4d48ed12fb52330f675_1532483_201_20_1_.webp`}
                  tone="light"
                />
              </div>
            </div>
            <div className="flex flex-col gap-[30px] max-[991px]:gap-5">
              <div data-in="bottom:500" style={{ opacity: 0 }} className="flex items-center">
                <img width={50} alt="social image" src={`${IMG}673c8b414695c496db0a05f0_Vector1.webp`} className="h-auto w-[50px] max-w-full" />
                <img width={50} alt="social image" src={`${IMG}673c8b414695c496db0a05f2_Vector2.webp`} className="-ml-[22px] h-auto w-[50px] max-w-full" />
                <img width={50} alt="social image" src={`${IMG}673c8b414695c496db0a05f1_Vector3.webp`} className="-ml-[22px] h-auto w-[50px] max-w-full" />
                <img height={47} alt="icon" src={`${IMG}673d8417e5962ce8dd301788_Group_201009002474.svg`} className="-ml-[15px] h-[47px] w-auto max-w-full" />
              </div>
              <div
                data-in="bottom:600"
                style={{ opacity: 0 }}
                className="flex max-w-[240px] items-start justify-start gap-5 max-[479px]:flex-col max-[479px]:items-center max-[479px]:justify-center"
              >
                <img
                  width={41}
                  alt="icon"
                  src={`${IMG}673d840306a6f57daa3850d1_Group_201009002221.svg`}
                  className="mt-[5px] w-[41px] max-w-full"
                />
                <div className="text-[17px] leading-[27px] text-body">
                  Rated <span className="text-black">4.9/5</span> from over <span className="text-black">600 </span>
                  reviews
                </div>
              </div>
            </div>
          </div>

          {/* ---------- visual ---------- */}
          <div className="relative z-10">
            <div className="relative max-[991px]:flex max-[991px]:flex-col max-[991px]:gap-[30px] max-[991px]:rounded-[20px] max-[991px]:bg-black max-[991px]:p-10 max-[479px]:p-5">
              <img
                width={658}
                alt="background"
                src={`${IMG}6749389a720eea8d5d0483de_about_20hero_20img_20backgroud_20_2_.webp`}
                className="z-5 block h-auto w-full rounded-[20px] object-cover max-[991px]:hidden"
              />
              <div data-in="left:300" style={{ opacity: 0 }} className={`${BOX} top-[10%] left-[16.2%]`}>
                <img width={278.5} style={{ width: 278.5 }} alt="card" src={`${IMG}6749389a720eea8d5d0483d8_first_20img_20hero.webp`} className={PIC} />
              </div>
              <div
                data-in="grow:400"
                style={{ opacity: 0 }}
                className={`${BOX} bottom-[38%] left-[31.8%] flex items-center justify-center min-[1440px]:left-[32.5%] max-[991px]:hidden`}
              >
                <img width={158} style={{ width: 158 }} alt="price" src={`${IMG}6749389a720eea8d5d0483da_Group_201009002297_20_1_.webp`} className={PIC} />
              </div>
              <div data-in="right:500" style={{ opacity: 0 }} className={`${BOX} right-[11%] bottom-[10%] min-[1440px]:right-[12.5%]`}>
                <img width={278.5} style={{ width: 278.5 }} alt="card" src={`${IMG}6749389a720eea8d5d0483d5_third_20img_20hero.webp`} className={PIC} />
              </div>
              <div className="absolute inset-y-0 left-[8%] w-[2px] bg-[#ffffff40] max-[991px]:hidden">
                <div className="h-[100px] w-[2px] overflow-hidden bg-[linear-gradient(271deg,#fff,#fff0_49%)]" />
              </div>
              <div className="absolute inset-y-0 right-[8%] w-[2px] bg-[#ffffff40] max-[991px]:hidden">
                <div className="h-[100px] w-[2px] overflow-hidden bg-[linear-gradient(93deg,#fff,#fff0_49%)]" />
              </div>
            </div>
            <div className="absolute bottom-[15%] -left-[17%] max-[991px]:hidden">
              <img
                data-updown
                alt="svg"
                src={`${IMG}6749389a720eea8d5d0483d2_668f8308983e734e585bbb6d_hero-element-p-500_202.svg`}
                className="block h-auto max-w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


