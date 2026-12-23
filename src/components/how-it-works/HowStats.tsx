"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { initReveal } from "./reveal";

const STATS = [
  { to: 5.9, dec: 1, suffix: "m", label: "Invoices Generated" },
  { to: 32, dec: 0, suffix: "+", label: "Report Types" },
  { to: 6.5, dec: 1, suffix: "%", label: "Stock Accuracy" },
  { to: 90, dec: 0, suffix: "k+", label: "Happy Customers" },
];

const STAT_NUMBER =
  "font-display text-[50px] leading-[1.16] capitalize min-[1280px]:text-[60px] max-[991px]:text-[45px] max-[767px]:text-[35px]";

export default function HowStats() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = initReveal();
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const dec = Number(el.dataset.dec);
        const suffix = el.dataset.suffix ?? "";
        const fmt = (v: number) => `${v.toFixed(dec)}${suffix}`;
        if (reduce) {
          el.textContent = fmt(to);
          return;
        }
        const o = { v: 0 };
        el.textContent = fmt(0);
        gsap.to(o, {
          v: to,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = fmt(o.v);
          },
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-[15px] pt-[130px] max-[991px]:pt-[70px]">
      <div className="mx-auto max-w-site">
        <div className="flex items-center justify-between gap-4 border-t border-black/15 pt-[60px] max-[767px]:grid max-[767px]:grid-cols-2 max-[767px]:place-items-center max-[767px]:gap-10 max-[767px]:pt-10 max-[479px]:grid-cols-1 max-[479px]:gap-8 max-[479px]:text-center">
          {STATS.map((s, i) => (
            <div key={s.label} data-in={`grow:${(i + 1) * 100}`} style={{ opacity: 0 }}>
              <div
                data-count={s.to}
                data-dec={s.dec}
                data-suffix={s.suffix}
                className={`text-black ${STAT_NUMBER}`}
              >
                {s.to.toFixed(s.dec)}
                {s.suffix}
              </div>
              <div className="pt-2.5 font-display text-[18px] text-body capitalize max-[991px]:text-[17px]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
