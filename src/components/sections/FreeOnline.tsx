"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";

const OPTIONS = [
  {
    href: "/feature-one",
    title: "Fast Setup, Even Faster Replies",
    text: "Get your inventory, billing and POS running in minutes, with a support team that answers quickly whenever you need a hand.",
  },
  {
    href: "/feature-two",
    title: "More Done, Less Stress",
    text: "Automate repetitive stock and billing tasks and watch interactions handled climb by 70%, so your team can focus on growing the business.",
  },
];

const BOXES = [
  { value: "20+", label: "Features" },
  { value: "70%", label: "Interactions Boost" },
];

const NUMBERS = [
  { value: "38%", label: "Higher Satisfaction" },
  { value: "24/7", label: "Support Available" },
  { value: "10k+", label: "Products Tracked" },
  { value: "90k+", label: "Invoices Created" },
];

const HEADING_BIG =
  "m-0 font-display text-[80px] leading-[1.22] font-normal text-ink capitalize min-[1280px]:text-[100px] max-[991px]:text-[45px] max-[479px]:text-[30px]";

const STAT_NUMBER =
  "font-display text-[50px] leading-[1.16] capitalize min-[1280px]:text-[60px] max-[991px]:text-[45px] max-[767px]:text-[35px]";

export default function FreeOnline() {
  const scope = useRef<HTMLElement>(null);
  // Hovering the first stat box swaps both boxes (Webflow IX2 e-2175 / e-2143).
  const [swap, setSwap] = useState(false);

  useGSAP(
    () => {
      const st = (el: Element, start = "top 88%") => ({
        trigger: el,
        start,
        once: true,
      });
      const common = { duration: 1, ease: "power4.out" } as const;

      // SCROLL_INTO_VIEW: opacity 0 + move (px) -> rest, 1000ms outQuart.
      gsap.utils.toArray<HTMLElement>("[data-in]").forEach((el) => {
        const [dir, delay] = (el.dataset.in ?? "up,0").split(",");
        const from: gsap.TweenVars = { opacity: 0, ...common };
        if (dir === "up") from.y = 100;
        if (dir === "left") from.x = -100;
        if (dir === "right") from.x = 100;
        if (dir === "scale") from.scale = 0.75;
        gsap.from(el, {
          ...from,
          delay: Number(delay),
          scrollTrigger: st(el),
        });
      });

      // Option box lines: width 0 -> 100%, 500ms ease after a 800ms lead-in.
      gsap.utils.toArray<HTMLElement>("[data-grow]").forEach((el) => {
        gsap.from(el, {
          width: 0,
          duration: 0.5,
          delay: 0.8,
          ease: "power1.inOut",
          scrollTrigger: st(el, "top bottom"),
        });
      });

      // MOUSE_MOVE over the section: image drifts -5%..5% on both axes.
      const section = scope.current;
      const img = section?.querySelector<HTMLElement>("[data-drift]");
      if (!section || !img) return;
      const move = (e: MouseEvent) => {
        const r = section.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        gsap.to(img, {
          xPercent: -5 + 10 * nx,
          yPercent: -5 + 10 * ny,
          duration: 0.9,
          ease: "power2.out",
          overwrite: "auto",
        });
      };
      const leave = () =>
        gsap.to(img, {
          xPercent: 0,
          yPercent: 0,
          duration: 0.9,
          ease: "power2.out",
          overwrite: "auto",
        });
      section.addEventListener("mousemove", move);
      section.addEventListener("mouseleave", leave);
      return () => {
        section.removeEventListener("mousemove", move);
        section.removeEventListener("mouseleave", leave);
      };
    },
    { scope },
  );

  const T = "0.5s ease";

  return (
    <section
      ref={scope}
      className="bg-[radial-gradient(circle_at_100%_0%,rgba(212,242,122,0.15),rgba(255,255,255,0)_13%),radial-gradient(circle_at_100%_60%,rgba(212,242,122,0.15),rgba(255,255,255,0)_10%)] px-[15px] pt-[100px] max-[991px]:bg-none max-[991px]:pt-[60px] max-[991px]:pb-[50px] max-[479px]:pb-[55px]"
    >
      <div className="mx-auto max-w-site">
        <div className="flex flex-col items-center justify-center">
          <div className="w-full overflow-hidden text-center">
            <h2 data-in="up,0.1" className={`${HEADING_BIG} text-center`}>
              Powerful Features.
            </h2>
          </div>
          <div className="flex items-center justify-center gap-[15px] overflow-hidden">
            <h2
              data-in="up,0.2"
              className={`${HEADING_BIG} max-[479px]:flex-none`}
            >
              Reliable
            </h2>
            <div data-in="up,0.2" className="flex max-[767px]:hidden">
              {/* eslint-disable @next/next/no-img-element */}
              <div>
                <img
                  src="/images/67650e6a79936d8be24380ab_Vector2.webp"
                  alt=""
                  height={64}
                  className="inline-block h-16 w-auto object-cover align-middle"
                />
              </div>
              <div className="-ml-[30px]">
                <img
                  src="/images/67650e6a79936d8be24380b7_Vector3.webp"
                  alt=""
                  height={64}
                  className="inline-block h-16 w-auto object-cover align-middle"
                />
              </div>
              <div className="-ml-[15px]">
                <img
                  src="/images/67650e6a79936d8be24380ff_Group_201009002474.svg"
                  alt=""
                  height={64}
                  className="inline-block h-16 w-auto object-cover align-middle"
                />
              </div>
              {/* eslint-enable @next/next/no-img-element */}
            </div>
            <h2 data-in="up,0.2" className={HEADING_BIG}>
              Support.
            </h2>
          </div>
          <div className="w-full overflow-hidden">
            <h2 data-in="up,0.3" className={`${HEADING_BIG} text-center`}>
              Happier Customers, Proven Results
            </h2>
          </div>
        </div>

        <div className="flex justify-start gap-[50px] py-[100px] min-[1440px]:gap-[100px] max-[991px]:flex-col max-[991px]:items-stretch max-[991px]:gap-[30px] max-[991px]:pt-10 max-[767px]:pb-[30px]">
          <div
            data-in="left,0.1"
            className="flex h-[703px] w-full max-w-[520px] items-center justify-center overflow-hidden rounded-[20px] max-[991px]:max-w-[1005px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              data-drift
              src="/images/67650e6a79936d8be2438100_expreince_20image.webp"
              alt=""
              width={520}
              className="z-5 h-[120%] w-[120%] max-w-none rounded-[20px] object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between gap-[50px] min-[992px]:self-start min-[1280px]:gap-20 min-[1920px]:h-[703px] max-[767px]:gap-10">
            <div className="flex flex-col gap-10 max-[767px]:gap-5">
              {OPTIONS.map((opt) => (
                <Link
                  key={opt.href}
                  href={opt.href}
                  className="relative flex max-w-[658px] flex-col gap-[15px] overflow-hidden pb-[30px] text-black max-[767px]:max-w-full max-[767px]:gap-5 max-[767px]:pb-5"
                >
                  <div data-in="right,0.1" className="flex items-center justify-start gap-[15px]">
                    <div className="flex items-center justify-start gap-[25px]">
                      <div className="font-display text-[22px] leading-[1.4] text-black capitalize max-[991px]:text-[20px]">
                        {opt.title}
                      </div>
                      <Image
                        src="/images/676566342dca83d58ff76e68_Group_202.svg"
                        alt=""
                        width={16}
                        height={14}
                      />
                    </div>
                  </div>
                  <div
                    data-in="right,0.1"
                    className="max-w-[564px] min-[1280px]:max-w-[600px] max-[991px]:max-w-full"
                  >
                    <p className="m-0 text-[17px] leading-[27px] min-[1920px]:text-body">
                      {opt.text}
                    </p>
                  </div>
                  <div
                    data-grow
                    className="absolute inset-x-0 bottom-0 h-px bg-black/15"
                  />
                </Link>
              ))}
            </div>

            <div className="flex max-w-[658px] items-end justify-between max-[767px]:flex-col-reverse max-[767px]:items-center max-[767px]:justify-between max-[767px]:gap-[35px]">
              {BOXES.map((box, i) => {
                const dark = i === 0 ? swap : !swap;
                const hi = dark ? "#fff" : "#000";
                return (
                  <div
                    key={box.value}
                    data-in="up,0.4"
                    onMouseEnter={i === 0 ? () => setSwap(true) : undefined}
                    onMouseLeave={i === 0 ? () => setSwap(false) : undefined}
                    style={{
                      backgroundColor: dark ? "#000" : "#d4f27a",
                      transition: `background-color ${T}`,
                    }}
                    className="flex max-w-[300px] flex-1 flex-col items-start justify-between gap-20 rounded-[20px] py-[30px] pl-[30px] max-[767px]:w-full max-[767px]:max-w-full"
                  >
                    <div>
                      <h1
                        className={`m-0 ${STAT_NUMBER}`}
                        style={{ color: hi, transition: `color ${T}` }}
                      >
                        {box.value}
                      </h1>
                      <div>
                        <div
                          className="font-display text-[18px] capitalize max-[991px]:text-[17px]"
                          style={{ color: hi, transition: `color ${T}` }}
                        >
                          {box.label}
                        </div>
                      </div>
                    </div>
                    <div className="pr-[9px] min-[1280px]:max-w-[200px]">
                      <p
                        className="m-0 text-[17px] leading-[27px]"
                        style={{
                          color: dark ? "#fff" : "#000",
                          transition: `color ${T}`,
                        }}
                      >
                        Built to keep every store running smoothly.
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 max-[767px]:grid max-[767px]:grid-cols-2 max-[767px]:place-items-center max-[767px]:gap-10 max-[479px]:grid-cols-1 max-[479px]:gap-8 max-[479px]:text-center">
          {NUMBERS.map((n, i) => (
            <div key={n.value} data-in={`scale,${(i + 1) / 10}`}>
              <div className={`text-black ${STAT_NUMBER}`}>{n.value}</div>
              <div className="pt-2.5 font-display text-[18px] text-body capitalize max-[991px]:text-[17px]">
                {n.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

