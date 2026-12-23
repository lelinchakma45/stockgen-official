"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import Lottie from "@/components/ui/Lottie";

const REWARDS = [
  {
    title: "Fast & Responsive Dashboard",
    href: "/feature-one",
    lottie: "/lottie/reward-1.json",
  },
  {
    title: "Instant Alerts & Updates",
    href: "/feature-two",
    lottie: "/lottie/reward-2.json",
  },
  {
    title: "Quick Access Widgets",
    href: "/feature-three",
    lottie: "/lottie/reward-3.json",
  },
] as const;

const PARAGRAPH =
  "Get a clear view of stock, sales and billing the moment you log in.";

function GetStartedButton({ href }: { href: string }) {
  return (
    <Link href={href} className="group flex items-center justify-start gap-[10px]">
      <div className="relative flex h-[27px] items-center justify-center overflow-hidden">
        <div className="text-[16px] font-semibold text-black transition-transform duration-300 ease-out group-hover:-translate-y-[30px]">
          Get Started Now
        </div>
        <div className="absolute translate-y-[30px] text-[16px] font-semibold text-black transition-transform duration-300 ease-out group-hover:translate-y-0">
          Get Started Now
        </div>
      </div>
      <div className="relative flex size-5 items-center justify-center gap-4 overflow-hidden">
        <Image
          src="/images/674d3a7e8850aa5dd6aa6836_Vector_201090.svg"
          alt="arrow"
          width={13}
          height={8}
          className="transition-transform duration-300 ease-out group-hover:translate-x-5"
        />
        <Image
          src="/images/674d3a7e8850aa5dd6aa6836_Vector_201090.svg"
          alt="arrow"
          width={13}
          height={8}
          className="absolute -translate-x-5 transition-transform duration-300 ease-out group-hover:translate-x-0"
        />
      </div>
    </Link>
  );
}

export default function Reward() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const h = "[data-reward-heading]";
      // IX2 e-2178: slide in from bottom (outQuart, 1s, delay .1s)
      gsap.from(h, {
        opacity: 0,
        y: 100,
        duration: 1,
        delay: 0.1,
        ease: "power4.out",
        scrollTrigger: { trigger: h, start: "top 88%", once: true },
      });
      // IX2 e-2190: scroll-scrubbed scale 1.4 -> 1.4 (30%) -> 1 (45%)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      tl.fromTo(h, { scale: 1.4 }, { scale: 1.4, duration: 30, ease: "none", immediateRender: true })
        .to(h, { scale: 1, duration: 15, ease: "none" })
        .to({}, { duration: 55 });
    },
    { scope },
  );
  return (
    <section
      ref={scope}
      className="px-[15px] pb-[130px] pt-[110px] min-[1280px]:pt-[95px] min-[1920px]:pt-[115px] max-[991px]:pb-[70px] max-[991px]:pt-0"
    >
      <div className="mx-auto max-w-site">
        <div className="sticky top-[130px] overflow-hidden">
          <h1
            data-reward-heading
            className="m-0 text-center font-display text-[35px] font-normal capitalize leading-[1.16] text-black min-[768px]:text-[45px] min-[992px]:text-[50px] min-[1280px]:text-[60px]"
          >
            Stockogen
          </h1>
        </div>
        <div className="max-[767px]:-mt-5 max-[479px]:-mt-[10px]">
          {REWARDS.map((item, i) => (
            <div
              key={i}
              data-reward-box
              className="sticky top-[250px] z-[3] mx-auto grid max-w-[1100px] grid-cols-2 rounded-[20px] bg-white px-[40px] pl-[60px] shadow-[0_20px_40px_rgba(0,0,0,0.06)] max-[991px]:px-[40px] max-[767px]:grid-cols-1 max-[479px]:px-5"
            >
              <div className="flex items-center justify-start py-[99px] max-[991px]:py-[40px] max-[767px]:pb-5 max-[767px]:pt-[40px]">
                <div
                  data-reward-text
                  className="flex max-w-[430px] flex-col items-start justify-start gap-5 max-[991px]:pr-[10px] max-[767px]:w-full max-[767px]:max-w-[1005px] max-[767px]:pr-0"
                >
                  <div className="max-w-[380px] font-display text-[35px] font-normal capitalize leading-[1.28] text-black max-[991px]:text-[28px] max-[767px]:max-w-[1005px] max-[767px]:text-[25px] min-[1280px]:max-w-[400px]">
                    {item.title}
                  </div>
                  <div className="text-body">
                    <p className="m-0 text-[17px] leading-[27px]">{PARAGRAPH}</p>
                  </div>
                  <GetStartedButton href={item.href} />
                </div>
              </div>
              <div
                data-reward-line
                className="absolute inset-y-[15%] left-[10%] right-0 mx-auto w-[2px] bg-[linear-gradient(#fff,rgba(0,0,0,0.16)_50%,#fff)] max-[767px]:hidden"
              />
              
              <div
                data-reward-logo
                className="flex items-center justify-center pl-[60px] max-[767px]:pl-0"
              >
                <Lottie src={item.lottie} className="flex h-[300px] w-full items-center justify-center" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


