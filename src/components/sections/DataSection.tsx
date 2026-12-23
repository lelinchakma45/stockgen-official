"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

const ITEMS = [
  {
    title: "Basic Support $299/mo",
    image: "/images/67469889f653470f0e8b2c54_Billing.webp",
    alt: "Stockogen billing screen",
    text: "Ideal for small shops getting started: inventory tracking, simple billing and email support to keep daily operations on track.",
  },
  {
    title: "Pro Support $499/mo",
    image: "/images/6746d759bf2186e98318bf85_Analysis.webp",
    alt: "Stockogen analytics dashboard",
    text: "For growing teams: full POS, advanced reports and priority support so every store and every sale stays in sync.",
  },
  {
    title: "Elite Support $1999/mo",
    image: "/images/6746d7593e4e465a1309c670_Payment.webp",
    alt: "Stockogen POS checkout",
    text: "For multi-store businesses: dedicated onboarding, custom workflows and round-the-clock support from a named success manager.",
  },
] as const;

// Responsive copy follows the pricing order (Basic, Pro, Elite)
const RESPONSIVE = [
  { title: ITEMS[0].title, image: ITEMS[0].image, alt: ITEMS[0].alt, text: ITEMS[0].text },
  { title: ITEMS[1].title, image: ITEMS[1].image, alt: ITEMS[1].alt, text: ITEMS[1].text },
  { title: ITEMS[2].title, image: ITEMS[2].image, alt: ITEMS[2].alt, text: ITEMS[2].text },
] as const;

// IX2 e-2191 (SCROLLING_IN_VIEW, "New Scroll Animation 3"): [keyframe %, value] per target.
type KF = [number, number][];
const SCRUB: Record<string, { rotation?: KF; opacity?: KF }> = {
  "box-one": { rotation: [[0, -10], [30, 0], [40, 20]] },
  "box-two": { rotation: [[0, -10], [30, -10], [40, 0], [50, 0], [55, 20]] },
  "box-three": { rotation: [[0, -10], [50, -10], [60, 0], [70, 10]] },
  "text-two": { opacity: [[30, 0], [45, 1], [60, 0]] },
  "text-three": { opacity: [[40, 0], [80, 1], [85, 0]] },
  "img-one": { opacity: [[20, 0], [30, 1], [35, 1], [40, 0]] },
  "img-two": { opacity: [[35, 0], [40, 1], [45, 1], [60, 0]] },
  "img-three": { opacity: [[50, 0], [60, 1], [70, 1], [85, 0]] },
};
const ORIGINS = ["origin-[100%_100%]", "origin-[100%_50%]", "origin-[100%_0]"];
const NAMES = ["one", "two", "three"];

export default function DataSection() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-data-section]",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
      tl.to({}, { duration: 100 });
      tl.fromTo("[data-ds-bar]", { scaleY: 0 }, { scaleY: 1, duration: 100, ease: "none" }, 0);
      for (const [key, props] of Object.entries(SCRUB)) {
        const el = scope.current?.querySelector(`[data-scrub="${key}"]`);
        if (!el) continue;
        for (const [prop, kfs] of Object.entries(props) as [string, KF][]) {
          gsap.set(el, { [prop]: kfs[0][1] });
          for (let i = 0; i < kfs.length - 1; i++) {
            tl.fromTo(
              el,
              { [prop]: kfs[i][1] },
              {
                [prop]: kfs[i + 1][1],
                duration: kfs[i + 1][0] - kfs[i][0],
                ease: "none",
                immediateRender: false,
              },
              kfs[i][0],
            );
          }
        }
      }
    },
    { scope },
  );

  return (
    <div ref={scope}>
      {/* Desktop */}
      <section data-data-section className="relative overflow-hidden bg-ink max-[991px]:hidden">
        <div className="absolute top-0 left-0 z-10 h-full w-[4px] bg-white/10">
          <div data-ds-bar className="h-full w-full origin-top bg-lime" />
        </div>
        <div className="flex items-stretch justify-between relative bg-transparent min-[1920px]:gap-[200px]">
          <div className="flex h-full flex-[0_50%] flex-col items-end justify-start bg-ink pb-[40px] pl-[15px] pr-[10px] min-[1920px]:h-[1880px]">
            <div className="flex w-full max-w-[660px] flex-1 flex-col items-end justify-start gap-[160px] pb-[60px] pt-[218px] min-[1920px]:max-w-full min-[1920px]:items-center min-[1920px]:gap-[350px]">
              {ITEMS.map((item, i) => (
                <div
                  key={item.title}
                  data-scrub={i === 0 ? undefined : `text-${NAMES[i]}`}
                  className="flex w-full flex-col gap-[30px] min-[1920px]:max-w-[600px]"
                >
                  <div className="max-w-[423px] max-[991px]:max-w-full">
                    <div className="bg-[linear-gradient(90deg,#d4f27a,#fff_50%,#d4f27a)] bg-clip-text font-display text-[35px] font-normal capitalize leading-[1.22] text-transparent min-[1280px]:text-[45px]">
                      {item.title}
                    </div>
                  </div>
                  <div className="max-w-[520px]">
                    <p className="m-0 mb-[10px] text-[17px] leading-[27px] text-white">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="-mr-[10%] flex max-w-[780px] flex-[0_50%] flex-col items-start justify-start pb-[40px] pt-[130px] min-[1920px]:-mr-[5%] min-[1920px]:h-[1880px] min-[1920px]:max-w-[1000px]">
            {ITEMS.map((item, i) => (
              <div
                key={item.image}
                data-scrub={`box-${NAMES[i]}`}
                className={`w-full rounded-[30px] border border-brand-light/40 bg-black p-[10px] ${ORIGINS[i]}`}
              >
                <Image
                  data-scrub={`img-${NAMES[i]}`}
                  src={item.image}
                  alt={item.alt}
                  width={817}
                  height={455}
                  sizes="(min-width: 1920px) 1000px, 780px"
                  className="h-full w-full rounded-[30px] object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Tablet / mobile */}
      <div className="hidden flex-col gap-[30px] bg-ink px-[15px] pb-[70px] pt-[65px] max-[991px]:flex">
        {RESPONSIVE.map((item) => (
          <div key={item.title} data-data-resp className="flex flex-col gap-5">
            <div className="flex w-full flex-col items-center justify-center gap-[10px]">
              <div className="max-w-full">
                <h2 className="m-0 text-center font-display text-[35px] font-normal capitalize leading-[1.22] text-white max-[767px]:text-[28px]">
                  {item.title}
                </h2>
              </div>
              <div className="max-w-full">
                <p className="m-0 mb-[10px] text-center text-[17px] leading-[27px] text-white">{item.text}</p>
              </div>
            </div>
            <div className="rounded-[30px] border border-brand-light/40 bg-ink p-[10px]">
              <Image
                src={item.image}
                alt={item.alt}
                width={817}
                height={455}
                sizes="(max-width: 991px) 100vw, 728px"
                className="h-full w-full flex-1 rounded-[20px] object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}



