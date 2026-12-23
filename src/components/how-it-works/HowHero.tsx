"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { FlipButton } from "@/components/layout/Header";
import { useGSAP } from "@/lib/gsap";
import { IMG, initFloat, initReveal } from "./reveal";

export default function HowHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (initReveal()) return;
      initFloat();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="bg-[radial-gradient(circle_at_70%_40%,#d4f27a59,#fff0_40%),radial-gradient(circle_at_25%_30%,#d4f27a40,#fff0_25%)] px-[15px] pt-[165px] pb-[120px] max-[991px]:bg-none max-[991px]:pt-[110px] max-[991px]:pb-[65px]"
    >
      <div className="mx-auto w-full max-w-site">
        <div className="grid grid-cols-2 items-center gap-[50px] max-[991px]:grid-cols-1 max-[991px]:gap-[40px]">
          <div>
            <div
              data-in="bottom:100"
              style={{ opacity: 0 }}
              className="font-display text-[14px] leading-[27px] tracking-[1px] text-black"
            >
              HOW IT WORKS
            </div>
            <div className="pt-[10px]">
              <h1
                data-in="bottom:200"
                style={{ opacity: 0 }}
                className="m-0 pb-5 font-display text-[50px] leading-[1.16] font-normal text-black capitalize min-[1280px]:text-[60px] max-[991px]:pb-[10px] max-[991px]:text-[45px] max-[767px]:text-[35px]"
              >
                Simple Setup, Powerful Results
              </h1>
            </div>
            <p
              data-in="bottom:300"
              style={{ opacity: 0 }}
              className="m-0 max-w-[520px] text-[17px] leading-[27px] text-body max-[991px]:max-w-full"
            >
              Stockogen gets you from setup to your first invoice in minutes. No complex training, no hidden fees, just a
              faster way to manage stock, billing and sales.
            </p>
            <div className="pt-10 pb-20 max-[991px]:pb-0 max-[767px]:py-5">
              <div
                data-in="bottom:400"
                style={{ opacity: 0 }}
                className="flex items-center justify-start gap-[15px] min-[1440px]:gap-3 max-[479px]:flex-col max-[479px]:items-start"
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
            <div className="max-[991px]:hidden">
              <div data-in="bottom:500" style={{ opacity: 0 }} className="flex items-center">
                <img width={50} alt="avatar" src={`${IMG}673c8b414695c496db0a05f0_Vector1.webp`} className="h-auto w-[50px] max-w-full" />
                <img width={50} alt="avatar" src={`${IMG}673c8b414695c496db0a05f2_Vector2.webp`} className="-ml-[22px] h-auto w-[50px] max-w-full" />
                <img width={50} alt="avatar" src={`${IMG}673c8b414695c496db0a05f1_Vector3.webp`} className="-ml-[22px] h-auto w-[50px] max-w-full" />
                <img height={47} alt="icon" src={`${IMG}673d8417e5962ce8dd301788_Group_201009002474.svg`} className="-ml-[15px] h-[47px] w-auto max-w-full" />
              </div>
              <div data-in="bottom:600" style={{ opacity: 0 }} className="flex max-w-[260px] items-start gap-5 pt-[30px]">
                <img width={41} alt="icon" src={`${IMG}673d840306a6f57daa3850d1_Group_201009002221.svg`} className="mt-[5px] w-[41px] max-w-full" />
                <div className="text-[17px] leading-[27px] text-body">
                  Rated <span className="text-black">4.9/5</span> from over <span className="text-black">600 </span>
                  review
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <div
              data-in="grow:300"
              style={{ opacity: 0 }}
              className="relative h-[620px] overflow-hidden rounded-[20px] max-[991px]:h-[520px] max-[479px]:h-[400px]"
            >
              <img
                alt="background"
                src={`${IMG}6749389a720eea8d5d0483de_about_20hero_20img_20backgroud_20_2_.webp`}
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-y-0 left-[8%] w-[2px] bg-[#ffffff40]">
                <div className="h-[100px] w-[2px] bg-[linear-gradient(271deg,#fff,#fff0_49%)]" />
              </div>
              <div className="absolute inset-y-0 right-[8%] w-[2px] bg-[#ffffff40]">
                <div className="h-[100px] w-[2px] bg-[linear-gradient(93deg,#fff,#fff0_49%)]" />
              </div>
              <div className="absolute top-[9%] left-[13%] w-[40%] rounded-[30px] border border-[#fff3] bg-[#fff3] p-[5px] backdrop-blur-[51px] max-[479px]:left-[8%] max-[479px]:w-[46%]">
                <img src={`${IMG}stockogen-phone-inventory.webp`} alt="Stockogen inventory screen" className="block h-auto w-full rounded-[26px]" />
              </div>
              <div className="absolute right-[13%] bottom-0 w-[40%] translate-y-[14%] rounded-[30px] border border-[#fff3] bg-[#fff3] p-[5px] backdrop-blur-[51px] max-[479px]:right-[8%] max-[479px]:w-[46%]">
                <img src={`${IMG}stockogen-phone-billing.webp`} alt="Stockogen billing screen" className="block h-auto w-full rounded-[26px]" />
              </div>
            </div>
            <div className="absolute bottom-[12%] -left-[9%] max-[991px]:hidden">
              <img
                data-updown
                alt="svg"
                src={`${IMG}6749389a720eea8d5d0483d2_668f8308983e734e585bbb6d_hero-element-p-500_202.svg`}
                className="block h-auto w-[120px] max-w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


