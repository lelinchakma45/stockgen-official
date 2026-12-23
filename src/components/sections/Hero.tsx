"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { FlipButton, WF_EASE } from "@/components/layout/Header";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const IMG = "/images/";

const OVERLAY_ONE =
  "absolute inset-x-0 -bottom-[10%] h-[880px] bg-[linear-gradient(176deg,#ffffff0f,#fff0_47%,#fff)] min-[1280px]:bg-[linear-gradient(176deg,#fff0,#ffffff0f_0%,#fff_88%)]";
const OVERLAY_TWO =
  "absolute inset-x-0 -bottom-[5%] h-[880px] bg-[linear-gradient(176deg,#fff0,#ffffff0f_0%,#fff)] min-[1280px]:-bottom-[1%] min-[1280px]:bg-[linear-gradient(176deg,#fff0,#ffffff0f_0%,#fff_55%)] min-[1440px]:bg-[linear-gradient(176deg,#fff0,#ffffff0f_0%,#fff_42%)]";

const STAT_H2 =
  "m-0 font-display text-[35px] leading-[1.22] font-normal text-black capitalize min-[1280px]:text-[45px] max-[767px]:text-[28px]";
const STAT_LABEL =
  "m-0 font-display text-[18px] text-body capitalize max-[991px]:text-[17px]";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const reveal = q("[data-reveal]") as HTMLElement[];

      if (reduce) {
        gsap.set(reveal, { opacity: 1 });
        return;
      }

      // ---- IX2 "slideInBottom" on scroll-into-view: 100px -> 0, opacity 0 -> 1, 1s outQuart ----
      reveal.forEach((el) => {
        const tween = gsap.fromTo(
          el,
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: Number(el.dataset.reveal) / 1000, paused: true },
        );
        ScrollTrigger.create({
          trigger: el.parentElement ?? el,
          start: "top 88%",
          once: true,
          onEnter: () => tween.play(),
        });
      });

      // ---- stat divider: hover grows a black line 0 -> 100% (500ms ease), leave shrinks it back ----
      q("[data-hero=stat]").forEach((item) => {
        const line = item.querySelector("[data-hero=line]");
        if (!line) return;
        item.addEventListener("mouseenter", () =>
          gsap.to(line, { width: "100%", duration: 0.5, ease: WF_EASE, overwrite: true }),
        );
        item.addEventListener("mouseleave", () =>
          gsap.to(line, { width: "0%", duration: 0.5, ease: WF_EASE, overwrite: true }),
        );
      });

      // ---- cloud slides +-25px, pop-up card bobs +-15px: 1s linear legs, yoyo ----
      const bob = (el: Element[], prop: "x" | "y", amp: number) => {
        if (!el.length) return;
        gsap
          .timeline()
          .to(el, { [prop]: -amp, duration: 0.7, ease: "power1.out" })
          .to(el, { [prop]: amp, duration: 1, ease: "none", repeat: -1, yoyo: true });
      };
      bob(q("[data-hero=side]"), "x", 25);
      bob(q("[data-hero=updown]"), "y", 15);

      // ---- orbit: the outer dashed circle turns once per 20s; logo + avatars counter-rotate (stay upright) ----
      const orbit = q("[data-hero=orbit]");
      if (orbit.length) {
        gsap.to(orbit, { rotation: 360, duration: 20, ease: "none", repeat: -1 });
        gsap.to(q("[data-hero=upright]"), { rotation: -360, duration: 20, ease: "none", repeat: -1 });
      }

      // ---- rings: drop in one after another from above, hold, drop out below; 2.54s loop ----
      const rings = q("[data-hero=ring]"); // order: one, two, three
      if (rings.length === 3) {
        const inAt = [0.14, 0.06, 0]; // three lands first
        const outAt = [1.81, 1.74, 1.69];
        const tl = gsap.timeline({ repeat: -1 });
        gsap.set(rings, { yPercent: -100, opacity: 0 });
        rings.forEach((r, i) => {
          tl.fromTo(r, { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, inAt[i]);
          tl.to(r, { yPercent: 100, opacity: 0, duration: 0.45, ease: "power2.inOut" }, outAt[i]);
          tl.set(r, { yPercent: -100 }, outAt[i] + 0.45);
        });
        tl.set({}, {}, 2.54);
      }
    },
    { scope: root },
  );
  return (
    <section
      ref={root}
      className="bg-[radial-gradient(circle_at_60%_25%,#d4f27a40,#fff0_11%),radial-gradient(circle_at_70%_35%,#d4f27a59,#fff0_36%)] px-[15px] pt-[180px] pb-[130px] min-[1280px]:bg-[radial-gradient(circle_at_60%_25%,#d4f27a40,#fff0_15%),radial-gradient(circle_at_72%_25%,#d4f27a59,#fff0_28%)] min-[1440px]:bg-[radial-gradient(circle_at_60%_25%,#d4f27a40,#fff0_19%),radial-gradient(circle_at_75%_25%,#d4f27a73,#fff0_25%)] max-[991px]:bg-none max-[991px]:pt-[120px] max-[991px]:pb-[70px]"
    >
      <div className="mx-auto w-full max-w-site">
        <div className="grid grid-cols-2 items-start justify-between gap-4 max-[767px]:grid-cols-1 max-[767px]:gap-[30px]">
          {/* ---------- text ---------- */}
          <div className="w-full min-[1280px]:pt-[40px] max-[767px]:text-center">
            <div className="relative">
              <h1
                data-reveal="100"
                style={{ opacity: 0 }}
                className="m-0 pb-5 font-display text-[50px] leading-[1.16] font-normal text-black capitalize min-[1280px]:text-[60px] max-[991px]:pb-[10px] max-[991px]:text-[45px] max-[767px]:text-[35px]"
              >
                Simplify Stock Management with Smarter Tools
              </h1>
              <p
                data-reveal="200"
                style={{ opacity: 0 }}
                className="m-0 max-w-[520px] pb-[30px] font-sans text-[17px] leading-[27px] font-normal text-black max-[991px]:w-full max-[991px]:max-w-full"
              >
                Say goodbye to inventory headaches. Manage stock, billing and POS in one simple platform built
                for growing businesses.
              </p>
            </div>

            <div
              data-reveal="300"
              style={{ opacity: 0 }}
              className="flex items-center justify-start gap-[15px] min-[1440px]:gap-3 max-[991px]:flex-col max-[991px]:items-start max-[767px]:flex-row max-[767px]:justify-center max-[479px]:flex-col max-[479px]:items-center"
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

            <div className="flex flex-col gap-[30px] pt-[60px] min-[1280px]:pt-[70px]">
              {[
                { value: "20+", label: "Powerful Features", delay: "400" },
                { value: "70%", label: "Faster Billing", delay: "500" },
              ].map((s) => (
                <div
                  key={s.value}
                  data-hero="stat"
                  data-reveal={s.delay}
                  style={{ opacity: 0 }}
                  className="relative flex max-w-[380px] items-end justify-between gap-5 border-b border-[#0003] pb-5 max-[767px]:w-full max-[767px]:max-w-full"
                >
                  <h2 className={STAT_H2}>{s.value}</h2>
                  <div className={STAT_LABEL}>{s.label}</div>
                  <div data-hero="line" className="absolute bottom-0 left-0 h-px w-0 bg-black" />
                </div>
              ))}
            </div>
          </div>

          {/* ---------- visuals ---------- */}
          <div className="relative flex w-full">
            <div
              className="relative z-[3] mt-[30%] -mr-[25%] min-[1280px]:mt-[40%] min-[1920px]:overflow-hidden max-[991px]:mt-0 max-[991px]:mr-0"
            >
              <img
                width={431}
                alt="Stockogen app on mobile"
                src={`${IMG}stockogen-phone-inventory.webp`}
                className="max-[991px]:size-full"
              />
              <div className={OVERLAY_ONE} />
            </div>

            <div className="relative z-[2] max-[991px]:hidden">
              <img width={431} alt="Stockogen app on mobile" src={`${IMG}stockogen-phone-billing.webp`} />
              <div className="absolute inset-x-0 top-[10%] mx-auto flex max-h-[342px] max-w-[342px] items-center justify-center overflow-hidden">
                <div
                  data-hero="orbit"
                  className="flex size-[342px] max-h-[342px] max-w-[342px] items-center justify-center rounded-full border border-dashed border-black/[.08]"
                >
                  <div className="relative flex size-[278px] items-center justify-center rounded-full border border-dashed border-[#0003] min-[1280px]:mx-auto">
                    <div
                      data-hero="upright"
                      className="absolute top-[3%] left-[15%] overflow-hidden rounded-lg shadow-[0_16px_32px_#d4f27a80]"
                    >
                      <img width={41} height={41} alt="Stockogen integration icon" src={`${IMG}673d83f41b7b88f45db9de56_aos1.webp`} />
                    </div>
                    <div
                      data-hero="upright"
                      className="absolute top-[22%] -right-[2%] overflow-hidden rounded-lg shadow-[0_16px_32px_#d4f27a80]"
                    >
                      <img width={41} height={41} alt="Stockogen integration icon" src={`${IMG}673d83f41b7b88f45db9de55_aos2.webp`} />
                    </div>
                    <div className="relative flex size-[204px] items-center justify-center rounded-full border border-dashed border-black/50">
                      <div
                        data-hero="upright"
                        className="absolute right-[5%] bottom-[5%] overflow-hidden rounded-lg shadow-[0_16px_32px_#d4f27a80]"
                      >
                        <img width={41} height={41} alt="Stockogen integration icon" src={`${IMG}673d83f41b7b88f45db9de54_aos3.webp`} />
                      </div>
                      <div
                        data-hero="upright"
                        className="absolute -bottom-[5%] -left-[10%] overflow-hidden rounded-lg shadow-[0_16px_32px_#d4f27a80]"
                      >
                        <img width={41} height={41} alt="Stockogen integration icon" src={`${IMG}673d83f41b7b88f45db9de53_aos4.webp`} />
                      </div>
                      <div className="flex size-[122px] items-center justify-center rounded-full border border-dashed border-black">
                        <img
                          data-hero="upright"
                          src={`${IMG}stockogen-mark.png`}
                          alt="Stockogen"
                          width={51}
                          height={51}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={OVERLAY_TWO} />
            </div>

            <div className="absolute top-[10%] left-[12%] z-[1] opacity-50 max-[991px]:hidden">
              {[0, 1, 2].map((i) => (
                <div key={i} data-hero="ring" className={i > 0 ? "-mt-[25%] min-[1280px]:-mt-[20%]" : ""}>
                  <img
                    src={`${IMG}673d83f41b7b88f45db9de57_ring.svg`}
                    alt="Decorative ring"
                    className="relative z-[5] object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-[40%] z-[5] flex items-end justify-between max-[991px]:hidden">
              <div className="-ml-[50px]">
                <img data-hero="side" className="drop-shadow-[0_10px_18px_rgba(0,0,0,0.25)]" height={63} alt="Stockogen" src={`${IMG}673d83f41b7b88f45db9de58_Cloude_201.svg`} />
              </div>
              <div className="min-[1280px]:mb-[10px] min-[1440px]:-mr-[50px] max-[767px]:hidden">
                <img data-hero="updown" width={358} alt="Low stock alert popup" src={`${IMG}stockogen-popup-lowstock.webp`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}




