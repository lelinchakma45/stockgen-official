"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { FlipButton, WF_EASE } from "@/components/layout/Header";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const IMG = "/images/";
const CHECK = `${IMG}673d7da9a6ddb538e6377119_Vector.svg`;



type Plan = {
  name: string;
  tagline: string;
  features: string[];
  href: string;
  popular?: boolean;
  monthly: [string, string];
  yearly: [string, string];
  /** number of enabled features (the rest are shown at .45 opacity) */
  enabled: number;
};

const PLANS: Plan[] = [
  {
    name: "Basic Support",
    tagline: "Growing Business & Small Brands",
    features: ["Seamless System", "Instant Messaging", "Effortless Team Collab", "Intuitive User Interface", "Streamlined Resolution", "Comprehensive Tracker", "24/7 Reliable", "Mobile Access"],
    href: "/product/starter-plan",
    monthly: ["$299", "$349"],
    yearly: ["$3,050", "$3,588"],
    enabled: 8,
  },
  {
    name: "Pro Support",
    tagline: "Emerging Business & Medium-sized Brands",
    features: ["Customized Flows", "Advanced Tools", "Rapid Templates", "Robust Security", "Integrated Support", "Efficient Task Flow", "Automated Email", "Insightful Feedback"],
    href: "/product/standard-plan",
    popular: true,
    monthly: ["$499", "$599"],
    yearly: ["$5,090", "$5,988"],
    enabled: 8,
  },
  {
    name: "Elite Support",
    tagline: "Established Business & Large Brands",
    features: ["Custom Branding", "Knowledge Management", "AI Responses", "API Integration", "Multi-Language", "CSAT Tracking", "Onboarding Tools", "Scalable Solutions"],
    href: "/product/premium-plan",
    monthly: ["$1999", "$2399"],
    yearly: ["$20,390", "$23,988"],
    enabled: 8,
  },
];

function PlanCard({ plan, yearly, delay }: { plan: Plan; yearly: boolean; delay?: number }) {
  const [price, strike] = yearly ? plan.yearly : plan.monthly;
  return (
    <div className="max-[991px]:w-full min-[992px]:flex-1">
      <div
        {...(delay !== undefined ? { "data-in": `left:${delay}`, style: { opacity: 0 } } : {})}
        className="rounded-[18px] bg-white pt-[30px] pb-10 shadow-[0_8px_97px_#00000014]"
      >
        <div className="px-[30px] pb-10 max-[991px]:pb-5">
          <div className={`flex items-center justify-between ${plan.popular ? "pb-1" : "pb-2.5"}`}>
            <div className="font-display text-[18px] leading-[27px] text-black capitalize max-[991px]:text-[17px]">
              {plan.name}
            </div>
            {plan.popular && (
              <div className="rounded-[30px] bg-black px-3.5 py-[3px]">
                <div className="text-white">Popular</div>
              </div>
            )}
          </div>
          <div className="flex items-center justify-start gap-2.5">
            <div className="font-display text-[35px] leading-[1.22] text-black capitalize min-[1280px]:text-[45px] max-[767px]:text-[28px]">
              {price}
            </div>
            <div className="relative flex items-center justify-center overflow-hidden">
              <div className="font-display text-[25px] leading-[35px] text-black">{strike}</div>
              <div className="absolute inset-[50%_0%_0%] h-0.5 w-full bg-black" />
            </div>
          </div>
          <div>{yearly ? "Per Year" : "Per Month"}</div>
          <div className="pt-1 text-black">{plan.tagline}</div>
        </div>
        <div className="flex flex-col gap-[15px] border-t border-[#0003] px-[30px] pt-10 max-[991px]:pt-5">
          <div className="pb-10 max-[991px]:pb-0">
            <FlipButton href={plan.href} label="Get Started Now" tone="dark" className="w-full" />
          </div>
          {plan.features.map((f, i) => (
            <div
              key={f}
              className={`flex items-center justify-start gap-5 ${i >= plan.enabled ? "opacity-45" : ""}`}
            >
              <img src={CHECK} alt="icon" width={21} height={21} />
              <div>{f}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PricingEmpowering() {
  const root = useRef<HTMLElement>(null);
  const circle = useRef<HTMLDivElement>(null);
  const [yearly, setYearly] = useState(false);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const els = gsap.utils.toArray<HTMLElement>("[data-in]");
      if (reduce) {
        gsap.set(els, { opacity: 1 });
        return;
      }

      // Webflow IX2 SCROLL_INTO_VIEW (offset 12%): slide in from bottom / left, 1s outQuart, per-element delay.
      els.forEach((el) => {
        const [kind, delay] = el.dataset.in!.split(":");
        const tween = gsap.fromTo(
          el,
          { opacity: 0, ...(kind === "left" ? { x: -100 } : { y: 100 }) },
          { opacity: 1, x: 0, y: 0, duration: 1, ease: "power4.out", delay: Number(delay) / 1000, paused: true },
        );
        ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => tween.play() });
      });

      // Decorative icons (>=1440px) loop: side-to-side +-25px / up-down +-15px, 1s linear legs, yoyo.
      const loop = (sel: string, amp: number) => {
        gsap
          .timeline()
          .to(sel, { x: sel === "[data-side]" ? -amp : 0, y: sel === "[data-side]" ? 0 : -amp, duration: 0.7, ease: "power1.out" })
          .to(sel, { x: sel === "[data-side]" ? amp : 0, y: sel === "[data-side]" ? 0 : amp, duration: 1, ease: "none", repeat: -1, yoyo: true });
      };
      loop("[data-side]", 25);
      loop("[data-updown]", 15);
    },
    { scope: root },
  );

  // IX2 click: circle slides 0% -> 150% (0.3s ease) and the monthly / yearly lists swap.
  const toggle = () => {
    const next = !yearly;
    setYearly(next);
    gsap.to(circle.current, { xPercent: next ? 150 : 0, duration: 0.3, ease: WF_EASE, overwrite: "auto" });
  };

  return (
    <section
      ref={root}
      className="bg-[radial-gradient(circle_at_30%_30%,#d4f27a59,#fff0_25%),radial-gradient(circle_at_20%_25%,#d4f27a40,#fff0_14%)] px-[15px] pt-[165px] pb-[125px] text-[17px] leading-[27px] text-body max-[991px]:bg-none max-[991px]:pt-[110px] max-[991px]:pb-[70px]"
    >
      <div className="relative mx-auto w-full max-w-[1230px]">
        <div className="mx-auto max-w-[900px]">
          <div className="pb-2.5">
            <div
              data-in="bottom:50"
              style={{ opacity: 0 }}
              className="text-center font-display tracking-[1px] text-black uppercase"
            >
              PRICING PLANS
            </div>
          </div>
          <h1
            data-in="bottom:100"
            style={{ opacity: 0 }}
            className="m-0 text-center font-display text-[50px] leading-[1.16] font-normal text-black capitalize min-[1280px]:text-[60px] max-[991px]:text-[45px] max-[767px]:text-[35px]"
          >
            Flexible Plans That Scale With Your Business
          </h1>
        </div>

        <div>
          <div
            data-in="bottom:50"
            style={{ opacity: 0 }}
            onClick={toggle}
            className="flex items-center justify-center gap-3 pt-[50px] max-[991px]:pt-[30px]"
          >
            <div>Monthly</div>
            <div className="flex h-7 w-16 cursor-pointer items-center justify-start rounded-[30px] border border-black bg-white pl-[3px]">
              <div ref={circle} className="size-[22px] rounded-full bg-black text-black" />
            </div>
            <div>Yearly</div>
          </div>

          <div className={`relative gap-[30px] pt-[30px] max-[991px]:flex-col max-[991px]:items-stretch min-[992px]:items-start ${yearly ? "hidden" : "flex"}`}>
            {PLANS.map((p, i) => (
              <PlanCard key={p.name} plan={p} yearly={false} delay={(i + 1) * 100} />
            ))}
          </div>
          <div className={`relative gap-[30px] pt-[30px] max-[991px]:flex-col max-[991px]:items-stretch min-[992px]:items-start ${yearly ? "flex" : "hidden"}`}>
            {PLANS.map((p) => (
              <PlanCard key={p.name} plan={p} yearly />
            ))}
          </div>
        </div>

        <div className="absolute top-[12%] -left-[3%] hidden min-[1440px]:block">
          <img data-side src={`${IMG}673c8b34828bbdede32aee0d_Vector_2015.svg`} alt="icon" className="inline-block max-w-full align-middle" />
        </div>
        <div className="absolute top-[20%] right-0 hidden min-[1440px]:block">
          <img
            data-updown
            src={`${IMG}6749389a720eea8d5d0483d2_668f8308983e734e585bbb6d_hero-element-p-500_202.svg`}
            alt="svg"
            className="inline-block max-w-full align-middle"
          />
        </div>
      </div>
    </section>
  );
}
