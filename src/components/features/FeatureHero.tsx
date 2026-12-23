"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { FlipButton, WF_EASE } from "@/components/layout/Header";
import Lottie from "@/components/ui/Lottie";
import { gsap, useGSAP } from "@/lib/gsap";
import { slideIn } from "./slideIn";

const IMG = "/images/";

// Hidden only while the (desktop-only) IX2 slide-in has not run; the original disables IX at <= 991px.
const HIDE = "min-[992px]:opacity-0";

const AVATARS = [
  "67493b297da28adaf6bb07dc_Ellipse_201165.webp",
  "67493b297da28adaf6bb07dd_Ellipse_201164.webp",
  "67493b297da28adaf6bb07e1_Ellipse_201161.webp",
  "67493b297da28adaf6bb07de_Ellipse_201159.webp",
  "67493b297da28adaf6bb07df_Ellipse_201162.webp",
  "67493b297da28adaf6bb07e0_Ellipse_201158.webp",
];
const AVATAR_ML = ["", "-ml-[10px]", "-ml-[12px]", "-ml-[12px]", "-ml-[12px]", "-ml-[12px]"];

export default function FeatureHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const q = gsap.utils.selector(root);
      if (reduce) {
        gsap.set(q("[data-in]"), { opacity: 1 });
        return;
      }

      // The original Webflow interactions are switched off at <= 991px.
      gsap.matchMedia().add("(min-width: 992px)", () => {
        // IX2 slideInBottom on scroll into view (12% offset).
        (q("[data-in]") as HTMLElement[]).forEach((el) => slideIn(el, Number(el.dataset.in)));

        // IX2 a-38 "rating point slide": translateY 100% -> 0, 1s ease, as soon as it enters.
        const point = q("[data-rating-point]")[0];
        if (point) {
          gsap.fromTo(
            point,
            { yPercent: 100 },
            {
              yPercent: 0,
              duration: 1,
              ease: WF_EASE,
              scrollTrigger: { trigger: point, start: "top bottom", once: true },
            },
          );
        }

        // Decorative squiggles drift back and forth (1s linear legs, yoyo).
        gsap.fromTo("[data-move-side]", { x: -25 }, { x: 25, duration: 1, ease: "none", repeat: -1, yoyo: true });
        gsap.fromTo("[data-move-updown]", { y: -15 }, { y: 15, duration: 1, ease: "none", repeat: -1, yoyo: true });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="bg-[radial-gradient(circle_at_30%_30%,#d4f27a59,#fff0_20%),radial-gradient(circle_at_20%_15%,#d4f27a40,#fff0_24%)] px-[15px] pt-[170px] pb-[130px] text-[17px] leading-[27px] text-body max-[991px]:bg-none max-[991px]:pt-[120px] max-[991px]:pb-[70px]"
    >
      <div className="mx-auto max-w-site">
        {/* ---------- top: heading + store buttons ---------- */}
        <div className="relative pb-[70px]">
          <div className="mx-auto max-w-[755px] overflow-hidden">
            <div
              data-in="50"
              className={`${HIDE} text-center font-display tracking-[1px] text-black uppercase`}
            >
              OUR FEATURES
            </div>
            <h1
              data-in="100"
              className={`${HIDE} my-0 pb-5 text-center font-display text-[50px] leading-[1.16] font-normal text-black capitalize min-[1280px]:text-[60px] max-[991px]:pb-[10px] max-[991px]:text-[45px] max-[767px]:text-[35px]`}
            >
              The Smart Platform For Stock, Billing And Sales
            </h1>
            <div className="mx-auto max-w-[650px] pb-[35px]">
              <p data-in="200" className={`${HIDE} m-0 text-center`}>
                Stockogen brings inventory, GST billing and POS together in one simple system, so you always know what
                you have, what you sold and what to reorder.
              </p>
            </div>
          </div>

          <div
            data-in="300"
            className={`${HIDE} flex items-center justify-center gap-[15px] min-[1440px]:gap-3 max-[479px]:flex-col`}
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

          <div className="absolute bottom-[35%] left-0 hidden min-[1440px]:block">
            <img
              data-move-side
              alt="icon"
              src={`${IMG}673c8b34828bbdede32aee0e_Vector_2016.svg`}
              className="inline-block max-w-full align-middle"
            />
          </div>
          <div className="absolute top-[40%] right-0 hidden min-[1440px]:block">
            <img
              data-move-updown
              alt="icon"
              src={`${IMG}673c8b34828bbdede32aee0d_Vector_2015.svg`}
              className="inline-block max-w-full align-middle"
            />
          </div>
        </div>

        {/* ---------- content wrapper ---------- */}
        <div className="relative flex items-end justify-center gap-10 min-[1280px]:justify-between min-[1280px]:gap-[30px] max-[991px]:grid max-[991px]:grid-cols-2 max-[991px]:place-items-end max-[991px]:justify-center max-[991px]:justify-items-stretch max-[991px]:gap-5 max-[767px]:grid-cols-1">
          <div
            data-in="300"
            className={`${HIDE} flex flex-none flex-col items-start justify-between rounded-[30px] bg-black py-[30px] pr-[60px] pl-5 min-[1280px]:py-[50px] min-[1280px]:pr-[80px] min-[1280px]:pl-[40px] max-[991px]:hidden`}
          >
            <div className="font-display text-[50px] leading-[1.16] text-white capitalize min-[1280px]:text-[60px]">
              40%
            </div>
            <div className="max-w-[180px] pt-[130px]">
              <p className="m-0">Fewer stock-outs with live inventory alerts.</p>
            </div>
          </div>

          <div
            data-in="400"
            className={`${HIDE} flex flex-none overflow-hidden rounded-[30px] pt-[30px] min-[1280px]:mb-[100px]`}
          >
            <div className="flex items-end justify-center rounded-[30px] border border-black/15 bg-white px-[45px] max-[991px]:w-full">
              <img
                width={210}
                alt="social image"
                src={`${IMG}67493b297da28adaf6bb07db_feature_20one.webp`}
                className="z-5 -mt-[30px] inline-block max-w-full object-cover align-middle shadow-[0_96px_60px_#0000004d] max-[767px]:w-full"
              />
            </div>
          </div>

          <div
            data-in="500"
            className={`${HIDE} hidden rounded-[30px] bg-lime min-[1280px]:block`}
          >
            <div className="pt-[60px] pb-[60px]">
              <Lottie
                src="/lottie/feature-1.json"
                className="h-[308px] w-[300px] min-[1280px]:-mb-[65px] min-[1280px]:[transform:translate(0,-130px)_scale(1.9)]"
              />
            </div>
          </div>

          <div data-in="600" className={`${HIDE} flex flex-none flex-col items-center justify-center gap-5`}>
            <div className="rounded-[30px] bg-black px-[50px] py-[30px] max-[767px]:flex max-[767px]:min-w-full max-[767px]:flex-col max-[767px]:items-center max-[767px]:justify-between">
              <div className="font-display text-white">500k+ Happy Customer</div>
              <div className="flex pt-5">
                {AVATARS.map((src, i) => (
                  <div key={src} className={AVATAR_ML[i]}>
                    <img
                      width={41}
                      alt={i < 3 ? "social image" : "image"}
                      src={`${IMG}${src}`}
                      className="z-5 inline-block max-w-full object-cover align-middle"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[30px] border border-black/15 bg-white max-[767px]:w-full">
              <div className="px-0 pt-5 pb-[50px] text-center max-[767px]:py-[30px]">New Stores Weekly</div>
              <div className="relative">
                <img
                  width={300}
                  alt="line"
                  src={`${IMG}67493b297da28adaf6bb07e3_Group_201009002473_20_1_.webp`}
                  className="z-5 inline-block max-w-full object-cover align-middle max-[767px]:w-full"
                />
                <div data-rating-point className="absolute right-1/2 bottom-0">
                  <img
                    width={17.5}
                    alt="icon"
                    src={`${IMG}67493b297da28adaf6bb07e6_Group_201009002290.webp`}
                    className="z-5 inline-block max-w-full object-cover align-middle shadow-[0_30px_70px_#00000014]"
                  />
                </div>
              </div>
              <div className="absolute top-[30%] right-[40%] flex h-[42px] w-[77px] items-center justify-center rounded-[12px] bg-white pb-[5px] pl-[5px] shadow-[0_20px_30px_#0000000d]">
                <div className="text-center font-display text-[20px] text-black capitalize max-[991px]:text-[18px]">
                  500+
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-0 left-[7%] hidden min-[1280px]:block">
            <img
              alt="svg"
              src={`${IMG}6749389a720eea8d5d0483d2_668f8308983e734e585bbb6d_hero-element-p-500_202.svg`}
              className="inline-block max-w-full align-middle"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

