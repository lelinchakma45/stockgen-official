"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

type PaymentCard = {
  title: string;
  text: string;
  iconOne: { src: string; height: number; className?: string };
  iconTwo: { src: string; height: number; className?: string };
};

const CARDS: PaymentCard[] = [
  {
    title: "Inventory & Stock Control",
    text: "Track every item in real time, with low-stock alerts and easy reordering.",
    iconOne: { src: "673d840306a6f57daa3850d3_Ellipse_201148.svg", height: 11 },
    iconTwo: { src: "673d840306a6f57daa3850d2_Ellipse_201149.svg", height: 12 },
  },
  {
    title: "Smart Billing System",
    text: "Create invoices and bills in seconds, with taxes and discounts handled for you.",
    iconOne: {
      src: "673d840306a6f57daa3850d5_Rectangle_203239.svg",
      height: 14,
      className: "-ml-[15px]",
    },
    iconTwo: {
      src: "673d840306a6f57daa3850d4_Rectangle_203240.svg",
      height: 14,
      className: "-mr-[15px]",
    },
  },
  {
    title: "POS System",
    text: "Sell faster at the counter while stock updates automatically after every sale.",
    iconOne: { src: "673d840306a6f57daa3850d6_Vector_20423.svg", height: 14 },
    iconTwo: { src: "673d840306a6f57daa3850cf_Vector_20424.svg", height: 14 },
  },
  {
    title: "Reports & Analytics",
    text: "See sales, stock and profit trends clearly to make smarter business decisions.",
    iconOne: { src: "673d840306a6f57daa3850d7_Vector_20425.svg", height: 12 },
    iconTwo: { src: "673d840306a6f57daa3850d8_Vector_20426.svg", height: 12 },
  },
];

function Icon({ src, height }: { src: string; height: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${src}`}
      alt=""
      height={height}
      style={{ height, width: "auto" }}
      className="inline-block max-w-full align-middle"
    />
  );
}

export default function SimplePayment() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Webflow IX2 SCROLL_INTO_VIEW (offset 12%): opacity 0 + y 100 -> 1 / 0,
      // 1000ms outQuart, per-element delay.
      gsap.utils.toArray<HTMLElement>("[data-in]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 100,
          duration: 1,
          ease: "power4.out",
          delay: Number(el.dataset.in),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope },
  );

  return (
    <section
      id="features"
      ref={scope}
      className="relative z-5 scroll-mt-[90px] -mt-[35%] px-[15px] min-[1440px]:-mt-[30%] min-[1920px]:-mt-[20%] max-[991px]:-mt-[20%] max-[767px]:-mt-[45%]"
    >
      <div className="mx-auto max-w-[1734px] rounded-[30px] bg-ink bg-[radial-gradient(circle_at_90%_0%,#d4f27a40,transparent_45%),radial-gradient(circle_at_0%_100%,#d4f27a26,transparent_40%)] px-[50px] py-[130px] min-[1440px]:px-[200px] max-[991px]:py-[65px] max-[767px]:px-5 max-[767px]:pt-[65px] max-[767px]:pb-[70px]">
        <div className="mx-auto max-w-site">
          <div className="grid grid-cols-[1fr_2.5fr] gap-x-4 gap-y-4 min-[1280px]:gap-10 min-[1440px]:gap-[130px] max-[991px]:grid-cols-1 max-[991px]:gap-10">
            <div className="flex flex-col justify-between max-[991px]:gap-[30px]">
              <div>
                <h2
                  data-in="0.5"
                  className="m-0 bg-[linear-gradient(270deg,#d4f27a,#fff_50%,#d4f27a)] bg-clip-text font-display text-[35px] leading-[1.22] font-normal text-transparent capitalize min-[1280px]:text-[45px] max-[479px]:text-[28px]"
                >
                  Everything You Need. All in One Place.
                </h2>
              </div>
              <div
                data-in="0.4"
                className="-mb-[5px] flex max-w-[260px] items-start justify-start gap-5 max-[991px]:mb-0"
              >
                <Image
                  src="/images/673d840306a6f57daa3850d1_Group_201009002221.svg"
                  alt="Stockogen rating badge"
                  width={42}
                  height={42}
                  className="mt-[5px]"
                />
                <p className="m-0 text-[17px] leading-[27px] text-white">Rated <span className="text-white">4.9/5 </span>from over{" "}
                  <span className="text-white">600 </span>review
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 pt-2 min-[1440px]:gap-[70px] max-[767px]:grid-cols-1 max-[767px]:gap-[25px]">
              {CARDS.map((card, idx) => (
                <div
                  key={card.title}
                  className="group relative cursor-pointer overflow-hidden border-b border-white/20"
                >
                  <div
                    data-in={idx < 2 ? "0.1" : "0.3"}
                    className="flex items-center justify-start gap-[25px]"
                  >
                    <div className="flex h-[63px] w-[63px] flex-col items-center justify-center rounded-[15px] border-2 border-white/10 bg-white/10 bg-[radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.2),rgba(255,255,255,0)_52%)]">
                      <div
                        className={`text-[17px] leading-[27px] transition-[translate] duration-300 ease-[ease] group-hover:translate-y-[13px] ${card.iconOne.className ?? ""}`}
                      >
                        <Icon {...card.iconOne} />
                      </div>
                      <div
                        className={`-mt-[15px] text-[17px] leading-[27px] transition-[translate] duration-300 ease-[ease] group-hover:-translate-y-[11px] ${card.iconTwo.className ?? ""}`}
                      >
                        <Icon {...card.iconTwo} />
                      </div>
                    </div>
                    <div className="font-display text-[22px] leading-[1.4] text-white capitalize max-[991px]:text-[20px]">
                      {card.title}
                    </div>
                  </div>
                  <div className="py-10 max-[767px]:py-5">
                    <p
                      data-in={idx < 2 ? "0.2" : "0.4"}
                      className="m-0 text-[17px] leading-[27px] text-white"
                    >
                      {card.text}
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
