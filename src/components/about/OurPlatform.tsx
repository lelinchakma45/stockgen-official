"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const IMG = "/images/";

const OVERLAY =
  "h-[45px] bg-black/5 min-[1280px]:h-[55px]";

export default function OurPlatform() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const q = gsap.utils.selector(root);

      // ---- IX2 slide-in on scroll-into-view (12% offset, 1s outQuart, delayed) ----
      if (!reduce) {
        (q("[data-in]") as HTMLElement[]).forEach((el) => {
          const [kind, delay] = el.dataset.in!.split(":");
          const tween = gsap.fromTo(
            el,
            { opacity: 0, y: 100, x: kind === "br" ? 100 : 0 },
            { opacity: 1, y: 0, x: 0, duration: 1, ease: "power4.out", delay: Number(delay) / 1000, paused: true },
          );
          ScrollTrigger.create({
            trigger: el.parentElement ?? el,
            start: "top 88%",
            once: true,
            onEnter: () => tween.play(),
          });
        });
      } else {
        gsap.set(q("[data-in]"), { opacity: 1 });
      }

      // ---- "platform heading Animation": scrubbed over the heading's pass through the
      // viewport; the three line covers wipe away to the right at 30-35 / 35-40 / 40-45 % ----
      const heading = q("[data-heading]")[0];
      const covers = q("[data-cover]");
      if (heading && covers.length === 3 && !reduce) {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: heading, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
        covers.forEach((c, i) => tl.fromTo(c, { xPercent: 0 }, { xPercent: 100, duration: 5 }, 30 + i * 5));
        tl.set({}, {}, 100);
      }
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <section className="overflow-hidden px-[15px]">
        <div className="mx-auto max-w-[1734px] overflow-hidden rounded-[15px] border border-black/15 bg-white pt-[120px] max-[991px]:pt-[70px] max-[767px]:pt-[65px]">
          <div className="mx-auto w-full max-w-site">
            <div data-heading className="relative max-w-[1122px] pl-[15px] max-[991px]:pr-[10px]">
              <h2
                data-in="top:100"
                style={{ opacity: 0 }}
                className="m-0 font-display text-[35px] leading-[1.22] font-normal text-black capitalize min-[1280px]:text-[45px] max-[767px]:text-[28px]"
              >
                Who We Are: Your Partner In Stock, Sales And Billing. Stockogen Gives Retailers, Wholesalers And
                Distributors Fast, Reliable And Easy-To-Use Tools To &nbsp;Track Inventory And Bill Effortlessly
              </h2>
              <div className="absolute inset-0 max-[991px]:hidden">
                <div data-cover className={OVERLAY} />
                <div data-cover className={OVERLAY} />
                <div data-cover className={OVERLAY} />
              </div>
            </div>

            <div className="flex items-center justify-between gap-10 px-[15px] pt-10 min-[1440px]:pt-5 min-[1920px]:gap-[60px] max-[991px]:flex-col max-[991px]:gap-5 max-[991px]:px-[10px] max-[991px]:pt-10 max-[479px]:pb-10">
              <div className="max-w-[618px] flex-1 border-t border-[#0003] pt-[50px] pb-[60px] max-[991px]:w-full max-[991px]:max-w-full max-[991px]:pt-[30px] max-[991px]:pb-0">
                <Link href="/feature-one" className="flex items-center justify-start gap-[25px] pb-[30px]">
                  <div className="font-display text-[20px] leading-[27px] text-black capitalize max-[991px]:text-[18px]">
                    Our Commitment To Excellence
                  </div>
                  <img width={16} height={14} alt="" src={`${IMG}676566342dca83d58ff76e68_Group_202.svg`} />
                </Link>
                <p data-in="top:200" style={{ opacity: 0 }} className="m-0 text-[17px] leading-[27px] text-body">
                  Our values guide everything we build. Customer First means every feature starts with a real business need.
                  Innovation Every Day keeps our platform ahead, while Integrity Matters and Accountable And Reliable
                  mean you can trust us with your stock and sales data. Today more than 5K+ businesses rely on us,
                  backed by 24/7 support and a 99% uptime guarantee.
                </p>
                <p
                  data-in="top:300"
                  style={{ opacity: 0 }}
                  className="m-0 pt-[30px] text-[17px] leading-[27px] text-body max-[991px]:pt-5"
                >
                  Collaboration Is Key and we are Always Improving, with over 10+ years of industry experience behind every release.
                </p>
              </div>
              <div className="-mr-[15px] flex-1 min-[1440px]:-mr-20 min-[1920px]:-mr-[250px] max-[991px]:mr-0 max-[991px]:flex max-[991px]:w-full max-[991px]:justify-center">
                <img
                  data-in="br:700"
                  style={{ opacity: 0 }}
                  src={`${IMG}67690d5d28f9f298e0d8734a_Mask_20group_20-_202024-12-23T124158.654.webp`}
                  alt=""
                  height={400}
                  className="z-5 block h-auto w-full object-cover max-[991px]:aspect-[565/400] max-[991px]:w-[565px] max-[991px]:max-w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* section-heading tab-padding-top: tall scroll track with sticky heading */}
      <div className="h-[300vh] max-[991px]:h-auto max-[991px]:pt-10 max-[991px]:pb-10">
        <SectionHeading />
      </div>
    </div>
  );
}

function SectionHeading() {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const mm = gsap.matchMedia();
      // IX2 "Text Overlay Animation": only the desktop layout (div-block hidden <= 991px).
      mm.add("(min-width: 992px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: track.current!.parentElement, start: "top bottom", end: "bottom top", scrub: 0.9 },
        });
        tl.set("[data-wipe]", { opacity: 0 }, 0);
        tl.fromTo("[data-big]", { scale: 1 }, { scale: 1.2, duration: 32 }, 28);
        tl.fromTo("[data-wipe]", { opacity: 0 }, { opacity: 1, duration: 32 }, 28);
        tl.fromTo("[data-wipe]", { xPercent: 0 }, { xPercent: 59, duration: 40 }, 60);
        tl.set({}, {}, 100);
      });
    },
    { scope: track },
  );

  return (
    <div ref={track} className="sticky top-[15vh] flex h-[80vh] items-center justify-center overflow-hidden max-[991px]:static max-[991px]:h-auto">
      <h2
        data-big
        className="m-0 bg-[linear-gradient(270deg,#fff,#000_50%,#fff)] bg-clip-text text-center font-display text-[80px] leading-[1.22] font-normal text-transparent capitalize min-[1280px]:text-[100px] max-[991px]:text-[60px] max-[991px]:leading-[70px] max-[767px]:text-[40px] max-[767px]:leading-[50px] max-[479px]:text-[28px] max-[479px]:leading-[35px]"
      >
        Manage Stock Faster
      </h2>
      <div data-wipe className="absolute inset-0 flex flex-row-reverse max-[991px]:hidden">
        <div className="h-full w-full flex-none bg-[radial-gradient(circle_farthest-corner_at_50%_50%,#0000,#fff_48%)]" />
        <div className="h-full w-full flex-none bg-white" />
      </div>
    </div>
  );
}


