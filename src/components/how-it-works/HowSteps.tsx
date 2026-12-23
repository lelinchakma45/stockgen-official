"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { IMG, initReveal } from "./reveal";

type Step = {
  num: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  /** phone = cropped phone mockup on a tinted tile; card = dashboard card in a black frame */
  kind: "phone" | "card";
  tint?: string;
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Set Up Your Business",
    text: "Create your Stockogen account, add your business details, GST number and store locations in just a few minutes.",
    image: "stockogen-phone-billing.webp",
    alt: "Stockogen setup screen",
    kind: "phone",
    tint: "bg-sky",
  },
  {
    num: "02",
    title: "Import Your Products",
    text: "Upload your product list from a spreadsheet or add items one by one, with prices, units and opening stock.",
    image: "6746d7593e4e465a1309c670_Payment.webp",
    alt: "Product import screen",
    kind: "card",
  },
  {
    num: "03",
    title: "Bill & Sell",
    text: "Create GST invoices or use the POS counter to sell in a few taps. Stock updates automatically with every sale.",
    image: "stockogen-phone-inventory.webp",
    alt: "Billing and POS screen",
    kind: "phone",
    tint: "border border-black/15 bg-white",
  },
  {
    num: "04",
    title: "Track Stock & Reports",
    text: "Watch stock levels, sales and profit from one live dashboard, with reports that show what to reorder and what sells best.",
    image: "6746d759bf2186e98318bf85_Analysis.webp",
    alt: "Reports dashboard",
    kind: "card",
  },
];

export default function HowSteps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (initReveal()) {
        gsap.set("[data-fill]", { scaleY: 1 });
        gsap.set("[data-chip]", { backgroundColor: "#d4f27a" });
        return;
      }

      // Progress line draws as the list scrolls through the viewport (scrubbed).
      gsap.fromTo(
        "[data-fill]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-track]", start: "top 55%", end: "bottom 55%", scrub: 0.7 },
        },
      );

      // Number chips light up lime once the line reaches them.
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((row) => {
        const chip = row.querySelector("[data-chip]");
        gsap.to(chip, {
          backgroundColor: "#d4f27a",
          borderColor: "#000",
          scale: 1.12,
          duration: 0.4,
          ease: "power2.out",
          paused: true,
          scrollTrigger: {
            trigger: row,
            start: "top 55%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-[15px] py-[130px] max-[991px]:py-[70px]">
      <div className="mx-auto w-full max-w-site">
        <div className="mx-auto max-w-[760px] pb-[80px] max-[991px]:pb-10">
          <div
            data-in="bottom:50"
            style={{ opacity: 0 }}
            className="pb-2.5 text-center font-display text-[14px] leading-[27px] tracking-[1px] text-black uppercase"
          >
            Get started in four steps
          </div>
          <h2
            data-in="bottom:100"
            style={{ opacity: 0 }}
            className="m-0 text-center font-display text-[35px] leading-[1.22] font-normal text-ink capitalize min-[1280px]:text-[45px] max-[479px]:text-[28px]"
          >
            From Setup To First Sale In Minutes
          </h2>
        </div>

        <div data-track className="relative">
          {/* line: centered on desktop, left rail on tablet/mobile */}
          <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-black/15 max-[991px]:left-[25px]">
            <div data-fill className="h-full w-full origin-top bg-black" />
          </div>

          <div className="flex flex-col gap-[100px] max-[991px]:gap-[50px]">
            {STEPS.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <div
                  key={s.num}
                  data-step
                  className="relative grid grid-cols-2 items-center gap-[130px] max-[1279px]:gap-[100px] max-[991px]:grid-cols-1 max-[991px]:gap-[30px] max-[991px]:pl-[75px] max-[479px]:pl-[60px]"
                >
                  <div
                    data-chip
                    className="absolute top-1/2 left-1/2 z-[2] flex size-[50px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-white font-display text-[17px] text-black max-[991px]:top-[40px] max-[991px]:left-[25px] max-[991px]:-translate-y-0 max-[479px]:top-[25px] max-[479px]:size-[44px]"
                  >
                    {s.num}
                  </div>

                  {/* text */}
                  <div className={`${flip ? "min-[992px]:order-2" : ""} max-[991px]:order-2`}>
                    <div
                      data-in={flip ? "right:100" : "left:100"}
                      style={{ opacity: 0 }}
                      className="rounded-[20px] border border-black/15 bg-white p-10 max-[479px]:p-[25px]"
                    >
                      <div className="font-display text-[80px] leading-none text-black/10 min-[1280px]:text-[100px] max-[991px]:text-[60px]">
                        {s.num}
                      </div>
                      <h3 className="m-0 pt-5 font-display text-[28px] leading-[1.22] font-normal text-black capitalize max-[991px]:text-[24px]">
                        {s.title}
                      </h3>
                      <p className="m-0 max-w-[460px] pt-[15px] text-[17px] leading-[27px] text-body">{s.text}</p>
                    </div>
                  </div>

                  {/* visual */}
                  <div className={`${flip ? "min-[992px]:order-1" : ""} max-[991px]:order-1`}>
                    <div data-in={flip ? "left:200" : "right:200"} style={{ opacity: 0 }}>
                      {s.kind === "phone" ? (
                        <div
                          className={`relative flex h-[420px] items-end justify-center overflow-hidden rounded-[30px] ${s.tint} max-[479px]:h-[320px]`}
                        >
                          <div className="w-[260px] translate-y-[12%] drop-shadow-[0_20px_40px_#00000026] max-[479px]:w-[200px]">
                            <img src={`${IMG}${s.image}`} alt={s.alt} className="block h-auto w-full" />
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-[30px] border border-black bg-black p-[10px]">
                          <img
                            src={`${IMG}${s.image}`}
                            alt={s.alt}
                            width={817}
                            height={455}
                            className="block h-auto w-full rounded-[20px] object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

