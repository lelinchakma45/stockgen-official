"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);
/** Webflow IX2 "ease" = cubic-bezier(.25,.1,.25,1) */
export const WF_EASE = CustomEase.create("wfEase", "0.25,0.1,0.25,1");

const IMG_PATH = "/images/";

type NavLink = { label: string; href: string };

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing-one" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Features", href: "/features" },
  { label: "Contact Us", href: "/contact-three" },
];

function NavItem({ link, current, onNavigate }: { link: NavLink; current: boolean; onNavigate: () => void }) {
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className={`group relative block px-[14px] py-[30px] text-[16px] leading-[27px] font-medium whitespace-nowrap transition-colors duration-300 hover:text-black max-[991px]:w-full max-[991px]:py-[10px] max-[991px]:pl-[15px] ${
        current ? "text-black" : "text-black"
      }`}
    >
      {link.label}
      <span
        aria-hidden
        className={`absolute bottom-[24px] left-[14px] h-px bg-black transition-[width] duration-500 ease-[cubic-bezier(.25,.1,.25,1)] max-[991px]:hidden ${
          current ? "w-[calc(100%-28px)]" : "w-0 group-hover:w-[calc(100%-28px)]"
        }`}
      />
    </Link>
  );
}

type FlipButtonProps = {
  href: string;
  label: string;
  icon?: string;
  /** dark = black button that floods white on hover; light = the inverse */
  tone: "dark" | "light";
  className?: string;
};

const BTN_ARROW = `${IMG_PATH}672c95826f840df9f86344ae_Arrow_201.svg`;

/**
 * Webflow "main-button-wrapper" with its IX2 hover (Button Animation 3/4 + pulse):
 * a circle floods the button (scale 1 -> 20 over 2.2s linear, y 0 -> -50% over .8s),
 * the inverted copy slides up (.5s inOutQuad); wrapper pulses 1 -> 1.05 -> 1.
 */
export function FlipButton({ href, label, icon, tone, className = "" }: FlipButtonProps) {
  const dark = tone === "dark";
  const wrap = useRef<HTMLAnchorElement>(null);
  const change = useRef<HTMLSpanElement>(null);
  const overlay = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    // y: 0 overrides the px value GSAP parses from the SSR inline translateY(100%),
    // otherwise it is added on top of yPercent and the text never reaches its resting place.
    gsap.set(change.current, { y: 0, yPercent: 100 });
    gsap.set(overlay.current, { xPercent: -50, yPercent: 0, scale: 1 });
  }, []);

  const enter = () => {
    const o = overlay.current;
    const c = change.current;
    if (!o || !c || !wrap.current) return;
    if (Number(gsap.getProperty(o, "scale")) <= 1.01) {
      gsap.set(o, { scale: 1, yPercent: 0 });
      gsap.set(c, { yPercent: 100 });
    }
    gsap.killTweensOf([o, c, wrap.current]);
    gsap.to(o, { scale: 20, duration: 2.2, ease: "none", overwrite: "auto" });
    gsap.to(o, { yPercent: -50, duration: 0.8, ease: "none", overwrite: "auto" });
    gsap.to(c, { yPercent: 0, duration: 0.5, ease: "power2.inOut", overwrite: "auto" });
    gsap
      .timeline()
      .set(wrap.current, { scale: 1 })
      .to(wrap.current, { scale: 1.05, duration: 0.5, ease: WF_EASE })
      .to(wrap.current, { scale: 1, duration: 0.5, ease: WF_EASE });
  };

  const leave = () => {
    const o = overlay.current;
    const c = change.current;
    if (!o || !c) return;
    gsap.killTweensOf([o, c]);
    gsap.to(o, { scale: 1, duration: 0.5, ease: WF_EASE });
    gsap.to(c, { yPercent: 100, duration: 0.5, ease: WF_EASE });
    gsap.to(o, { yPercent: 50, duration: 0.5, delay: 0.3, ease: WF_EASE });
  };

  return (
    <Link
      ref={wrap}
      href={href}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className={`relative inline-flex max-w-full items-center justify-center overflow-hidden rounded-lg border border-black/20 transition-colors duration-500 hover:border-black ${
        dark ? "bg-lime" : "bg-section"
      } ${className}`}
    >
      <span
        className={`flex w-full items-center justify-center gap-[15px] rounded-lg px-[25px] py-[17px] ${
          dark ? "bg-lime" : "bg-section"
        }`}
      >
        {icon && <img width={17} height={20} alt="icon" src={icon} className="invert" />}
        <span className={`text-[16px] leading-[27px] capitalize text-black`}>{label}</span>
        <img src={BTN_ARROW} alt="" className="invert" />
      </span>
      <span
        ref={change}
        aria-hidden
        className="absolute inset-0 z-[2] flex items-center justify-center gap-[15px] rounded-[1000px] px-[25px] py-[17px]"
        style={{ transform: "translateY(100%)" }}
      >
        {icon && <img width={17} height={20} alt="" src={icon} />}
        <span className={`text-[16px] leading-[27px] capitalize text-white`}>{label}</span>
        <img src={BTN_ARROW} alt="" />
      </span>
      <span
        ref={overlay}
        aria-hidden
        className={`pointer-events-none absolute top-full left-1/2 z-[1] size-[100px] rounded-full bg-black`}
      />
    </Link>
  );
}

function GetInTouchButton() {
  return <FlipButton href="/contact-three" label="Contact Sales" tone="dark" className="max-[991px]:hidden" />;
}
export default function Header({ currentPath }: { currentPath?: string } = {}) {
  const routerPathname = usePathname();
  const pathname = currentPath ?? routerPathname;
  const [mobileOpen, setMobileOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  // Original navbar: background goes transparent -> white and the shadow fades in, scrubbed over
  // roughly the first 100px of scroll.
  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / 101));
      if (rootRef.current) rootRef.current.style.backgroundColor = `rgba(255,255,255,${p})`;
      if (shadowRef.current) shadowRef.current.style.opacity = String(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const closeAll = () => setMobileOpen(false);

  return (
    <div ref={rootRef} className="fixed inset-x-0 top-0 z-[99999] w-full" style={{ willChange: "background" }}>
      <header className="relative z-[1000] flex items-center justify-center px-[15px] min-[1440px]:px-0 max-[991px]:pr-0">
        <div className="mx-auto w-full max-w-site">
          <div className="grid grid-cols-[.5fr_1.5fr_.8fr] items-center justify-between gap-x-4 min-[1280px]:grid-cols-[.6fr_2fr_.8fr] min-[1440px]:grid-cols-[1fr_2fr_1fr] max-[991px]:grid-cols-[1.5fr_3fr_.25fr] max-[767px]:grid-cols-[2.5fr_3fr_.25fr] max-[479px]:grid-cols-[3fr_3fr_.25fr] max-[479px]:gap-x-0">
            <Link
              href="/"
              className="relative block max-[991px]:w-full max-[991px]:max-w-[300px] max-[991px]:pl-[10px] max-[767px]:pl-0"
            >
              <img height={40} alt="Stockogen" src="/images/stockogen-logo-dark.png" className="h-10 w-auto" />
            </Link>

            <nav
              aria-label="Main"
              className={`flex justify-center gap-[10px] max-[991px]:absolute max-[991px]:inset-x-0 max-[991px]:top-full max-[991px]:max-h-[calc(100vh-90px)] max-[991px]:w-full max-[991px]:flex-col max-[991px]:items-start max-[991px]:justify-start max-[991px]:overflow-y-auto max-[991px]:bg-white max-[991px]:py-[10px] ${
                mobileOpen ? "max-[991px]:flex" : "max-[991px]:hidden"
              }`}
            >
              {NAV_LINKS.map((link) => (
                <NavItem key={link.label} link={link} current={pathname === link.href} onNavigate={closeAll} />
              ))}
            </nav>

            <div className="flex items-center justify-end gap-5 min-[1920px]:gap-[30px]">
              <div className="min-[1920px]:mt-[5px] min-[1920px]:border-r min-[1920px]:border-solid min-[1920px]:border-black/20 min-[1920px]:pr-5">
                <div className="relative inline-block">
                  <a
                    href="#"
                    role="button"
                    aria-haspopup="dialog"
                    aria-label="Open cart"
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex max-w-full cursor-pointer items-center bg-transparent px-[15px] py-[9px]"
                  >
                    <img src="/images/674eab03030ce35fdba88948_Vector_20_17_.svg" width={24} height={24} alt="" />
                    <span className="absolute top-0 right-[2px] flex size-5 min-h-5 min-w-5 items-center justify-center rounded-full bg-lime px-0 text-center text-[11px] leading-[18px] font-bold text-black">
                      0
                    </span>
                  </a>
                </div>
              </div>
              <GetInTouchButton />
            </div>

            <button
              type="button"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="relative hidden cursor-pointer select-none px-[15px] py-[18px] text-[24px] max-[991px]:block"
            >
              <span
                className={`mb-[6px] block h-[2px] w-[21.28px] bg-black transition-transform duration-500 ease-[cubic-bezier(.25,.1,.25,1)] ${
                  mobileOpen ? "translate-y-[8px] rotate-45" : ""
                }`}
              />
              <span
                className={`mb-[6px] block h-[2px] w-[21.28px] bg-black transition-transform duration-500 ease-[cubic-bezier(.25,.1,.25,1)] ${
                  mobileOpen ? "-rotate-45" : ""
                }`}
              />
              <span
                className={`mb-[6px] block h-[2px] bg-black transition-all duration-500 ease-[cubic-bezier(.25,.1,.25,1)] ${
                  mobileOpen ? "w-0" : "w-[11px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>
      <div
        ref={shadowRef}
        className="pointer-events-none absolute inset-0 opacity-0 shadow-[0_50px_100px_#0000001a]"
        style={{ willChange: "opacity" }}
      />
    </div>
  );
}






