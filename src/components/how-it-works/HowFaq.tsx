"use client";

import { useRef, useState } from "react";
import { FlipButton } from "@/components/layout/Header";
import { gsap, useGSAP } from "@/lib/gsap";
import { initReveal } from "./reveal";

const FAQS = [
  {
    q: "What is Stockogen and how does it work?",
    a: "Stockogen is stock management, billing and POS software. Add your products, create invoices or sell at the counter, and stock and reports update automatically.",
  },
  {
    q: "How do I get started with Stockogen?",
    a: "Sign up, add your business details, import your products and you are ready to bill. Our team can guide you through onboarding.",
  },
  {
    q: "Can I try Stockogen before subscribing?",
    a: "Yes. You can start a free trial of the Professional Plan, with no credit card required.",
  },
  {
    q: "What if I need more features as I grow?",
    a: "You can upgrade your plan or add extras such as storage, premium support, multi-language support and custom integrations at any time.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. You can cancel anytime from your account settings, with no hidden charges.",
  },
];

export default function HowFaq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      initReveal();
    },
    { scope: root },
  );

  // Height animation: the open item is auto-height; others are collapsed to 0.
  const toggle = (i: number) => {
    const body = root.current?.querySelectorAll<HTMLElement>("[data-body]");
    const icons = root.current?.querySelectorAll<HTMLElement>("[data-icon]");
    if (!body || !icons) return;
    const next = open === i ? -1 : i;
    body.forEach((el, idx) => {
      gsap.to(el, { height: idx === next ? "auto" : 0, duration: 0.4, ease: "power2.inOut", overwrite: "auto" });
    });
    icons.forEach((el, idx) => {
      gsap.to(el, { rotation: idx === next ? 45 : 0, duration: 0.3, ease: "power2.out", overwrite: "auto" });
    });
    setOpen(next);
  };

  return (
    <section ref={root} className="px-[15px] py-[130px] max-[991px]:py-[70px]">
      <div className="mx-auto w-full max-w-site">
        <div className="grid grid-cols-[1fr_1.6fr] gap-[100px] max-[1279px]:gap-[50px] max-[991px]:grid-cols-1 max-[991px]:gap-10">
          <div className="min-[992px]:self-start">
            <div
              data-in="bottom:50"
              style={{ opacity: 0 }}
              className="pb-2.5 font-display text-[14px] leading-[27px] tracking-[1px] text-black uppercase"
            >
              Questions & answers
            </div>
            <h2
              data-in="bottom:100"
              style={{ opacity: 0 }}
              className="m-0 font-display text-[35px] leading-[1.22] font-normal text-ink capitalize min-[1280px]:text-[45px] max-[479px]:text-[28px]"
            >
              Good To Know Before You Start
            </h2>
            <p
              data-in="bottom:200"
              style={{ opacity: 0 }}
              className="m-0 max-w-[420px] pt-5 text-[17px] leading-[27px] text-body max-[991px]:max-w-full"
            >
              Need more help? Call +91 95475 78920 or email info@stockogen.com and our team will get back to you quickly.
            </p>
            <div data-in="bottom:300" style={{ opacity: 0 }} className="pt-[30px]">
              <FlipButton href="/contact-three" label="Contact Us" tone="dark" />
            </div>
          </div>

          <div className="flex flex-col gap-[15px]">
            {FAQS.map((f, i) => (
              <div
                key={f.q}
                data-in={`bottom:${(i + 1) * 100}`}
                style={{ opacity: 0 }}
                className="overflow-hidden rounded-[20px] border border-black/15 bg-white transition-shadow duration-300 hover:shadow-[0_8px_60px_#0000000f]"
              >
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => toggle(i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 bg-transparent p-[25px] text-left max-[479px]:p-5"
                >
                  <span className="font-display text-[20px] leading-[1.4] text-black max-[479px]:text-[18px]">{f.q}</span>
                  <span
                    data-icon
                    style={{ transform: i === 0 ? "rotate(45deg)" : undefined }}
                    className="relative size-[34px] flex-none rounded-full bg-lime"
                  >
                    <span className="absolute top-1/2 left-1/2 h-[2px] w-[12px] -translate-x-1/2 -translate-y-1/2 bg-black" />
                    <span className="absolute top-1/2 left-1/2 h-[12px] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-black" />
                  </span>
                </button>
                <div data-body style={{ height: i === 0 ? "auto" : 0 }} className="overflow-hidden">
                  <p className="m-0 max-w-[640px] px-[25px] pb-[25px] text-[17px] leading-[27px] text-body max-[479px]:px-5 max-[479px]:pb-5">
                    {f.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
