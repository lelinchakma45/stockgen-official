"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { slideIn } from "./slideIn";

const IMG = "/images/";

// Hidden only until the (desktop-only) IX2 slide-in runs; the original disables IX at <= 991px.
const HIDE = "min-[992px]:opacity-0";

type PayCard = {
  title: string;
  para: string;
  titleDelay: number;
  paraDelay: number;
  one: { src: string; h: number; cls?: string };
  two: { src: string; h: number; cls?: string };
};


const CARDS: PayCard[] = [
  {
    title: "Inventory Management",
    para: "Track every item across locations in real time, with low-stock alerts and easy stock adjustments.",
    titleDelay: 100,
    paraDelay: 200,
    one: { src: "673d840306a6f57daa3850d3_Ellipse_201148.svg", h: 11 },
    two: { src: "673d840306a6f57daa3850d2_Ellipse_201149.svg", h: 12 },
  },
  {
    title: "Billing & Invoicing",
    para: "Create GST-ready invoices in seconds and automate billing so nothing slips through the cracks.",
    titleDelay: 100,
    paraDelay: 200,
    one: { src: "673d840306a6f57daa3850d5_Rectangle_203239.svg", h: 14, cls: "-ml-[15px]" },
    two: { src: "673d840306a6f57daa3850d4_Rectangle_203240.svg", h: 14, cls: "-mr-[15px]" },
  },
  {
    title: "POS System",
    para: "Ring up sales fast at the counter with barcode scanning, multiple payment modes and instant receipts.",
    titleDelay: 300,
    paraDelay: 400,
    one: { src: "673d840306a6f57daa3850d6_Vector_20423.svg", h: 14 },
    two: { src: "673d840306a6f57daa3850cf_Vector_20424.svg", h: 14 },
  },
  {
    title: "Reporting & Analytics",
    para: "See sales, stock and profit trends at a glance with clear reports that show you what to do next.",
    titleDelay: 300,
    paraDelay: 400,
    one: { src: "673d840306a6f57daa3850d7_Vector_20425.svg", h: 12 },
    two: { src: "673d840306a6f57daa3850d8_Vector_20426.svg", h: 12 },
  },
];

const IMG_BASE = "z-5 object-cover rounded-[20px] shadow-[0_50px_100px_#00000014]";
const FULL_TAB = "max-w-full";
const CARD =
  "flex h-full min-h-[620px] flex-col items-center justify-between gap-[50px] overflow-hidden rounded-[20px] border border-black/15 bg-white bg-[url('/images/673d84491b7b88f45dba29eb_experince-bg.webp')] bg-cover bg-[0_0] bg-no-repeat pb-[30px] max-[991px]:min-h-0 max-[991px]:gap-[30px] max-[991px]:px-5 max-[991px]:pt-10 max-[991px]:pb-[10px] max-[767px]:gap-[30px]";
const H4 = "text-center font-display text-[22px] leading-[1.4] text-black capitalize max-[991px]:text-[20px]";

export default function FeatureButterWay() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const q = gsap.utils.selector(root);
      if (reduce) {
        gsap.set(q("[data-in]"), { opacity: 1 });
        return;
      }

      // The original Webflow interactions are all switched off at <= 991px.
      gsap.matchMedia().add("(min-width: 992px)", () => {
        // IX2 slideInBottom on scroll into view (12% offset).
        (q("[data-in]") as HTMLElement[]).forEach((el) => slideIn(el, Number(el.dataset.in)));

        // IX2 a-23 "Text Overlay Animation": scrubbed over the 300vh heading track.
        const track = q("[data-track]")[0];
        if (track) {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: track, start: "top bottom", end: "bottom top", scrub: 0.9 },
          });
          tl.set("[data-wipe]", { opacity: 0 }, 0);
          tl.fromTo("[data-big]", { scale: 1 }, { scale: 1.2, duration: 32 }, 28);
          tl.fromTo("[data-wipe]", { opacity: 0 }, { opacity: 1, duration: 32 }, 28);
          tl.fromTo("[data-wipe]", { xPercent: 0 }, { xPercent: 59, duration: 40 }, 60);
          tl.set({}, {}, 100);
        }

        // IX2 a-82: scrubbed (smoothing 90, linear); cards one/two rotate in over 0-35%, three/four over 35-60%.
        const exp = q("[data-exp]")[0];
        if (exp) {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: exp, start: "top bottom", end: "bottom top", scrub: 0.9 },
          });
          tl.fromTo("[data-card='one']", { rotation: -25, opacity: 0 }, { rotation: 0, opacity: 1, duration: 35 }, 0)
            .fromTo("[data-card='two']", { rotation: 25, opacity: 0 }, { rotation: 0, opacity: 1, duration: 35 }, 0)
            .fromTo("[data-card='three']", { rotation: -20, opacity: 0 }, { rotation: 0, opacity: 1, duration: 25 }, 35)
            .fromTo("[data-card='four']", { rotation: 20, opacity: 0 }, { rotation: 0, opacity: 1, duration: 25 }, 35)
            .set({}, {}, 100);
        }
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="bg-black bg-[radial-gradient(circle_at_60%,#d4f27a33,#fff0_29%),radial-gradient(circle_at_75%_40%,#d4f27a30,#fff0_20%)] px-[15px] pt-[120px] pb-[130px] text-[17px] leading-[27px] text-body min-[1280px]:bg-[radial-gradient(circle_at_65%,#d4f27a33,#fff0_29%),radial-gradient(circle_at_75%_40%,#d4f27a30,#fff0_20%)] max-[991px]:py-[70px] max-[479px]:bg-none"
    >
      {/* ---------- feature-one-butter-way ---------- */}
      <div className="mx-auto max-w-site">
        <div className="grid grid-cols-[1fr_2.5fr] gap-x-4 gap-y-4 min-[1280px]:gap-10 min-[1440px]:gap-[130px] max-[991px]:grid-cols-1 max-[991px]:gap-10">
          <div className="flex flex-col justify-between max-[991px]:gap-[30px]">
            <div>
              <h2
                data-in="500"
                className={`${HIDE} m-0 bg-[linear-gradient(270deg,#d4f27a,#fff_50%,#d4f27a)] bg-clip-text font-display text-[35px] leading-[1.22] font-normal text-transparent capitalize min-[1280px]:text-[45px] max-[767px]:text-[28px]`}
              >
                All the Tools You Need to Manage Your Business
              </h2>
            </div>
            <div
              data-in="400"
              className={`${HIDE} -mb-[5px] flex max-w-[260px] items-start justify-start gap-5 max-[991px]:mb-0`}
            >
              <img
                width={42}
                height={42}
                alt="icon"
                src={`${IMG}673d840306a6f57daa3850d1_Group_201009002221.svg`}
                className="mt-[5px] inline-block max-w-full align-middle"
              />
              <p className="m-0 text-white">
                Rated <span className="text-white">4.9/5 </span>from over <span className="text-white">600 </span>review
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 pt-2 min-[1440px]:gap-[70px] max-[767px]:grid-cols-1 max-[767px]:gap-[25px]">
            {CARDS.map((c) => (
              <div
                key={c.title}
                className="group relative overflow-hidden border-b border-[#fff3] min-[1920px]:cursor-pointer"
              >
                <div data-in={c.titleDelay} className={`${HIDE} flex items-center justify-start gap-[25px]`}>
                  <div className="flex h-[63px] w-[63px] flex-col items-center justify-center rounded-[15px] border-2 border-[#ffffff1a] bg-[#ffffff1a] bg-[radial-gradient(circle_at_50%_100%,#fff3,#fff0_52%)]">
                    <div
                      className={`transition-[translate] duration-300 ease-[ease] group-hover:translate-y-[13px] ${c.one.cls ?? ""}`}
                    >
                      <img
                        height={c.one.h}
                        alt="logo"
                        src={`${IMG}${c.one.src}`}
                        style={{ height: c.one.h, width: "auto" }}
                        className="inline-block max-w-full align-middle"
                      />
                    </div>
                    <div
                      className={`-mt-[15px] transition-[translate] duration-300 ease-[ease] group-hover:-translate-y-[11px] ${c.two.cls ?? ""}`}
                    >
                      <img
                        height={c.two.h}
                        alt="logo"
                        src={`${IMG}${c.two.src}`}
                        style={{ height: c.two.h, width: "auto" }}
                        className="inline-block max-w-full align-middle"
                      />
                    </div>
                  </div>
                  <div className="font-display text-[22px] leading-[1.4] text-white capitalize max-[991px]:text-[20px]">
                    {c.title}
                  </div>
                </div>
                <div className="py-10 max-[767px]:py-5">
                  <p data-in={c.paraDelay} className={`${HIDE} m-0 text-white`}>
                    {c.para}
                  </p>
                </div>
                <div className="absolute inset-x-0 bottom-0 mt-0.5 h-px w-0 bg-[linear-gradient(267deg,#d4f27a,#d4f27a)] transition-[width] duration-500 ease-[ease] group-hover:w-full max-[991px]:hidden" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- sticky heading ---------- */}
      <div className="bg-black px-[15px] max-[991px]:pt-10">
        <div data-track className="mx-auto h-[300vh] max-[991px]:h-auto max-[991px]:pb-10">
          <div className="sticky top-[15vh] flex h-[80vh] items-center justify-center overflow-hidden max-[991px]:static max-[991px]:h-auto">
            <h2
              data-big
              className="m-0 bg-[linear-gradient(270deg,#000,#fff_50%,#000)] bg-clip-text text-center font-display text-[80px] leading-[1.22] font-normal text-transparent capitalize min-[1280px]:text-[100px] max-[991px]:text-[60px] max-[991px]:leading-[70px] max-[767px]:text-[40px] max-[767px]:leading-[50px] max-[479px]:text-[28px] max-[479px]:leading-[35px]"
            >
              Manage Stock Faster
            </h2>
            <div data-wipe className="absolute inset-0 flex flex-row-reverse max-[991px]:hidden">
              <div className="h-full w-full flex-none bg-[radial-gradient(circle_farthest-corner_at_50%_50%,#0000,#000_48%)]" />
              <div className="h-full w-full flex-none bg-black" />
            </div>
          </div>
        </div>
      </div>

      {/* ---------- feature-one-best-experince ---------- */}
      <div data-exp className="overflow-hidden">
        <div className="mx-auto max-w-site">
          <div className="mx-auto max-w-[501px] pb-[70px] max-[991px]:pb-10">
            <h2
              data-in="200"
              className={`${HIDE} m-0 bg-[linear-gradient(90deg,#d4f27a,#fff_50%,#d4f27a)] bg-clip-text text-center font-display text-[35px] leading-[1.22] font-normal text-transparent capitalize min-[1280px]:text-[45px] max-[767px]:text-[28px]`}
            >
              Feel The Best Experience With Our Features
            </h2>
          </div>

          <div className="grid grid-flow-col grid-cols-2 place-items-start justify-items-stretch gap-[30px] min-[1280px]:gap-[60px] max-[991px]:grid-flow-row max-[991px]:grid-cols-1 max-[991px]:gap-0">
            <div className="flex flex-col gap-[30px] min-[1280px]:gap-[60px]">
              {/* card one */}
              <div data-card="one" className={`${CARD} origin-bottom-right`}>
                <div className="relative z-1 flex w-full flex-row items-center justify-center">
                  <div>
                    <img
                      width={409}
                      alt="image"
                      src={`${IMG}673d7d883d2886f0261e9b19_Faster_20card1.webp`}
                      className={`${IMG_BASE} inline-block ${FULL_TAB}`}
                    />
                  </div>
                  <div className="-ml-[32%]">
                    <img
                      width={242}
                      alt="image"
                      src={`${IMG}67494c5ef779a0576208348a_Group_201009002305.webp`}
                      className={`${IMG_BASE} inline-block ${FULL_TAB}`}
                    />
                  </div>
                </div>
                <div className="max-w-[465px] max-[991px]:w-full max-[991px]:max-w-none">
                  <div className="mx-auto max-w-[360px] pb-[30px] max-[767px]:pb-5">
                    <div className={H4}>
                      Fast &amp; Responsive
                      <br /> Dashboard
                    </div>
                  </div>
                </div>
              </div>

              {/* card three */}
              <div data-card="three" className={`${CARD} origin-bottom-right`}>
                <div className="relative z-1 flex w-full flex-col items-center justify-start max-[991px]:flex-row">
                  <div>
                    <img
                      width={409}
                      alt="image"
                      src={`${IMG}673d7d883d2886f0261e9b1e_Faster_20card5.webp`}
                      className={`${IMG_BASE} -mt-[25px] inline-block max-[991px]:mt-0 ${FULL_TAB}`}
                    />
                  </div>
                  <div className="absolute top-[40%] right-[10%] max-[991px]:relative max-[991px]:right-0 max-[991px]:-ml-[70px]">
                    <img
                      width={158}
                      alt="price"
                      src={`${IMG}6749389a720eea8d5d0483da_Group_201009002297_20_1_.webp`}
                      className={`${IMG_BASE} inline-block ${FULL_TAB}`}
                    />
                  </div>
                </div>
                <div className="max-w-[465px] max-[991px]:w-full max-[991px]:max-w-none">
                  <div className="mx-auto max-w-[360px] pb-[30px] max-[767px]:pb-5">
                    <div className={H4}>Get Instant Notifications For Every Stock And Sales Update</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-[70px] flex flex-col gap-[30px] min-[1280px]:gap-[60px] max-[991px]:mt-[30px]">
              {/* card two */}
              <div data-card="two" className={`${CARD} origin-bottom-left`}>
                <div className="relative flex max-h-[355px] w-full flex-col items-center justify-start max-[991px]:gap-5">
                  <div className="-ml-[15%] max-[991px]:ml-0">
                    <img
                      width={349.5}
                      alt="image"
                      src={`${IMG}673d84491b7b88f45dba29f0_Group_201009002195.webp`}
                      className={`${IMG_BASE} inline-block ${FULL_TAB}`}
                    />
                  </div>
                  <div className="-mt-[9%] ml-20 max-[991px]:mt-0 max-[991px]:ml-0">
                    <img
                      width={328.5}
                      alt="social image"
                      src={`${IMG}673c8b34828bbdede32aedf9_Group_201000001682.webp`}
                      className={`${IMG_BASE} inline-block ${FULL_TAB}`}
                    />
                  </div>
                </div>
                <div className="max-w-[465px] max-[991px]:w-full max-[991px]:max-w-none">
                  <div className="mx-auto max-w-[360px] pb-[30px] max-[767px]:pb-5">
                    <div className={H4}>Quick Access Widgets For Your Daily Tasks</div>
                  </div>
                </div>
              </div>

              {/* card four */}
              <div data-card="four" className={`${CARD} origin-bottom-left`}>
                <div className="relative flex max-h-[355px] w-full flex-col items-center justify-start gap-5">
                  <div>
                    <img
                      width={392}
                      alt="image"
                      src={`${IMG}67493d7c86e2b1e2c02da397_Table_201_20_1_.webp`}
                      className={`${IMG_BASE} inline-block ${FULL_TAB}`}
                    />
                  </div>
                  <div>
                    <img
                      width={391.5}
                      alt="image"
                      src={`${IMG}674939bdff2d55c24166c63e_Tab_202.webp`}
                      className={`${IMG_BASE} inline-block ${FULL_TAB}`}
                    />
                  </div>
                </div>
                <div className="max-[991px]:w-full max-[991px]:max-w-none">
                  <div className="mx-auto max-w-[360px] pb-[30px] max-[767px]:pb-5">
                    <div className={H4}>Real-time Workflow Sync Across Your Whole Team</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


