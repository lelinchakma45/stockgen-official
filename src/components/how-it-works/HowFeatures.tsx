"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { IMG, initReveal } from "./reveal";

type Card = {
  title: string;
  text: string;
  a: { src: string; height: number; cls?: string };
  b: { src: string; height: number; cls?: string };
};

const CARDS: Card[] = [
  {
    title: "Fast & Responsive Dashboard",
    text: "A quick, clean dashboard that loads instantly, even with thousands of products.",
    a: { src: "673d840306a6f57daa3850d3_Ellipse_201148.svg", height: 11 },
    b: { src: "673d840306a6f57daa3850d2_Ellipse_201149.svg", height: 12 },
  },
  {
    title: "Instant Notification",
    text: "Get alerted right away about low stock, new orders and pending payments.",
    a: { src: "673d840306a6f57daa3850d5_Rectangle_203239.svg", height: 14, cls: "-ml-[15px]" },
    b: { src: "673d840306a6f57daa3850d4_Rectangle_203240.svg", height: 14, cls: "-mr-[15px]" },
  },
  {
    title: "Quick Access Widgets",
    text: "Jump to billing, stock and reports from handy widgets on your home screen.",
    a: { src: "673d840306a6f57daa3850d6_Vector_20423.svg", height: 14 },
    b: { src: "673d840306a6f57daa3850cf_Vector_20424.svg", height: 14 },
  },
  {
    title: "Real-time Workflow Sync",
    text: "Every sale, purchase and adjustment syncs across your team and devices instantly.",
    a: { src: "673d840306a6f57daa3850d7_Vector_20425.svg", height: 12 },
    b: { src: "673d840306a6f57daa3850d8_Vector_20426.svg", height: 12 },
  },
];

const ICON = "inline-block max-w-full align-middle";

export default function HowFeatures() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (initReveal()) return;
      // Scrubbed: the black panel eases from slightly inset to full width as it crosses the viewport.
      gsap.fromTo(
        "[data-panel]",
        { scale: 0.94 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-panel]", start: "top bottom", end: "top 30%", scrub: 0.7 },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-[15px]">
      <div
        data-panel
        className="mx-auto max-w-[1734px] rounded-[30px] bg-ink bg-[radial-gradient(circle_at_90%_0%,#d4f27a40,transparent_45%),radial-gradient(circle_at_0%_100%,#d4f27a26,transparent_40%)] px-[50px] py-[130px] min-[1440px]:px-[200px] max-[991px]:py-[65px] max-[767px]:px-5 max-[767px]:pb-[70px]"
      >
        <div className="mx-auto max-w-site">
          <div className="grid grid-cols-[1fr_2.5fr] gap-x-4 gap-y-4 min-[1280px]:gap-10 min-[1440px]:gap-[130px] max-[991px]:grid-cols-1 max-[991px]:gap-10">
            <div className="flex flex-col justify-between max-[991px]:gap-[30px]">
              <div>
                <div
                  data-in="bottom:50"
                  style={{ opacity: 0 }}
                  className="pb-2.5 font-display text-[14px] leading-[27px] tracking-[1px] text-white uppercase"
                >
                  Advantages
                </div>
                <h2
                  data-in="bottom:100"
                  style={{ opacity: 0 }}
                  className="m-0 bg-[linear-gradient(270deg,#d4f27a,#fff_50%,#d4f27a)] bg-clip-text font-display text-[35px] leading-[1.22] font-normal text-transparent capitalize min-[1280px]:text-[45px] max-[479px]:text-[28px]"
                >
                  All In One Platform
                </h2>
              </div>
              <div
                data-in="bottom:200"
                style={{ opacity: 0 }}
                className="-mb-[5px] flex max-w-[260px] items-start gap-5 max-[991px]:mb-0"
              >
                <img src={`${IMG}673d840306a6f57daa3850d1_Group_201009002221.svg`} alt="icon" width={42} height={42} className="mt-[5px]" />
                <p className="m-0 text-[17px] leading-[27px] text-white">Rated <span className="text-white">4.9/5 </span>from over <span className="text-white">600 </span>review
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 pt-2 min-[1440px]:gap-[70px] max-[767px]:grid-cols-1 max-[767px]:gap-[25px]">
              {CARDS.map((c, i) => (
                <div key={c.title} className="group relative cursor-pointer overflow-hidden border-b border-white/20">
                  <div
                    data-in={`bottom:${(Math.floor(i / 2) + 1) * 100}`}
                    style={{ opacity: 0 }}
                    className="flex items-center gap-[25px]"
                  >
                    <div className="flex h-[63px] w-[63px] flex-col items-center justify-center rounded-[15px] border-2 border-white/10 bg-white/10 bg-[radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.2),rgba(255,255,255,0)_52%)]">
                      <div className={`text-[17px] leading-[27px] transition-[translate] duration-300 ease-[ease] group-hover:translate-y-[13px] ${c.a.cls ?? ""}`}>
                        <img src={`${IMG}${c.a.src}`} alt="" style={{ height: c.a.height, width: "auto" }} className={ICON} />
                      </div>
                      <div className={`-mt-[15px] text-[17px] leading-[27px] transition-[translate] duration-300 ease-[ease] group-hover:-translate-y-[11px] ${c.b.cls ?? ""}`}>
                        <img src={`${IMG}${c.b.src}`} alt="" style={{ height: c.b.height, width: "auto" }} className={ICON} />
                      </div>
                    </div>
                    <div className="font-display text-[22px] leading-[1.4] text-white capitalize max-[991px]:text-[20px]">
                      {c.title}
                    </div>
                  </div>
                  <div className="py-10 max-[767px]:py-5">
                    <p
                      data-in={`bottom:${(Math.floor(i / 2) + 1) * 100 + 100}`}
                      style={{ opacity: 0 }}
                      className="m-0 text-[17px] leading-[27px] text-white"
                    >
                      {c.text}
                    </p>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 mt-0.5 h-px w-0 bg-[linear-gradient(267deg,#d4f27a,#d4f27a)] transition-[width] duration-500 ease-[ease] group-hover:w-full max-[991px]:hidden" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
