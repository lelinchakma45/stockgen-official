"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { FlipButton, WF_EASE } from "@/components/layout/Header";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const IMG = "/images/";
const CHECK = `${IMG}673d7da9a6ddb538e6377119_Vector.svg`;

const FEATURES = [
  "Seamless System",
  "Instant Messaging",
  "Effortless Team Collab",
  "Intuitive User Interface",
  "Mobile Access",
  "24/7 Reliable Support",
  "Multi-user Access",
  "Custom Integrations",
];

type Plan = {
  name: string;
  href: string;
  popular?: boolean;
  monthly: [string, string];
  yearly: [string, string];
  /** number of enabled features (the rest are shown at .45 opacity) */
  enabled: number;
};

const PLANS: Plan[] = [
  { name: "Basic Support", href: "/product/starter-plan", monthly: ["$299", "$349"], yearly: ["$3,050", "$3,588"], enabled: 5 },
  { name: "Pro Support", href: "/product/standard-plan", popular: true, monthly: ["$499", "$599"], yearly: ["$5,090", "$5,988"], enabled: 6 },
  { name: "Elite Support", href: "/product/premium-plan", monthly: ["$1999", "$2299"], yearly: ["$20,390", "$23,988"], enabled: 8 },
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
        </div>
        <div className="flex flex-col gap-[15px] border-t border-[#0003] px-[30px] pt-10 max-[991px]:pt-5">
          <div className="pb-10 max-[991px]:pb-0">
            <FlipButton href={plan.href} label="Get Started Now" tone="dark" className="w-full" />
          </div>
          {FEATURES.map((f, i) => (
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

export default function FeatureFuture() {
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
        ScrollTrigger.create({ trigger: el.parentElement ?? el, start: "top 88%", once: true, onEnter: () => tween.play() });
      });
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
      className="px-[15px] pt-[120px] pb-0 text-[17px] leading-[27px] text-body max-[991px]:pt-[60px]"
    >
      <div className="mx-auto w-full max-w-[1230px]">
        <div className="mx-auto max-w-[580px] overflow-hidden">
          <h2
            data-in="bottom:100"
            style={{ opacity: 0 }}
            className="m-0 text-center font-display text-[35px] leading-[1.22] font-normal text-black capitalize min-[1280px]:text-[45px] max-[767px]:text-[28px]"
          >
            Smart Pricing for Every Stage of Your Business
          </h2>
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
      </div>
    </section>
  );
}
