"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

/* eslint-disable @next/next/no-img-element */

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing-one" },
  { label: "Features", href: "/features" },
];

const utilityLinks = [
  { label: "Contact Us", href: "/contact-three" },
  { label: "Request a Demo", href: "/how-it-works" },
  { label: "Free Trial", href: "/pricing-one" },
  { label: "FAQ", href: "/how-it-works" },
  { label: "Get Started", href: "/contact-three" },
];

const socials = [
  { label: "Youtube", href: "https://youtube.com" },
  { label: "X-twitter", href: "https://x.com" },
  { label: "Linkedin", href: "https://linkedin.com" },
];

const mutedLink = "text-white transition-colors duration-300 hover:text-white";
const heading =
  "font-display text-[20px] leading-[27px] text-white capitalize max-lg:text-[18px]";

/**
 * variant "about" = Webflow footer variant d223481e: no top padding (the review section above
 * already ends with its own padding-bottom) and the address does not brighten on hover.
 */
export default function Footer({ variant = "default" }: { variant?: "default" | "about" } = {}) {
  const about = variant === "about";
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <footer
      data-sec="ft"
      className={`bg-white px-[15px] text-[17px] leading-[27px] min-[1920px]:px-[90px] ${
        about ? "pt-0" : "pt-[130px] max-lg:pt-[70px]"
      }`}
    >
      <div className="mx-auto max-w-[1735px]">
        <div className="rounded-[30px] bg-black px-[50px] pt-[130px] max-lg:px-[15px] max-lg:pt-[65px] min-[1440px]:px-[100px]">
          {/* CTA + newsletter */}
          <div className="flex items-start justify-between gap-20 pb-[60px] max-lg:flex-col max-lg:gap-[50px] max-lg:pb-10">
            <div className="max-lg:w-full">
              <div className="w-[501px] max-lg:w-full">
                <h2 className="m-0 pb-5 max-lg:pb-2.5 bg-[linear-gradient(253deg,#d4f27a,#fff_54%,#d4f27a)] bg-clip-text font-display text-[35px] leading-[1.22] font-normal text-transparent capitalize xl:text-[45px] max-md:text-[28px]">
                  Start Managing Smarter with Stockogen
                </h2>
                <p className="m-0 text-white">
                  Manage your stock, billing and POS in one platform, and say goodbye to inventory headaches.
                </p>
              </div>
            </div>

            <div className="flex-1 max-lg:w-full min-[1920px]:max-w-[740px] min-[1920px]:items-center min-[1920px]:justify-end">
              <div className="w-full min-[1920px]:flex-col">
                <div className="text-white">SUBSCRIBE FOR EXCLUSIVE INSIGHTS AND OFFERS</div>
                <div className="mb-[15px] py-5 min-[1920px]:mb-0 min-[1920px]:py-[30px]">
                  {done ? (
                    <div role="status" className="rounded-lg bg-white/15 px-6 py-5 text-white">
                      Thank you! Your submission has been received!
                    </div>
                  ) : (
                    <form
                      onSubmit={onSubmit}
                      className="flex flex-col justify-between gap-[30px] md:max-lg:flex-row md:items-start xl:flex-row"
                    >
                      <div className="relative w-full">
                        <input
                          type="email"
                          required
                          maxLength={256}
                          name="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter Your Email"
                          aria-label="Email address"
                          className="mb-0 block h-[66px] w-full max-w-full flex-1 rounded-lg border-0 bg-white/15 py-[33px] pr-3 pl-[60px] text-[14px] leading-5 text-white outline-none focus:ring-1 focus:ring-white/40"
                        />
                        <div className="pointer-events-none absolute top-[30%] bottom-0 left-[5%] max-lg:left-[4%]">
                          <img className="mt-1.5" src="/images/673c8c3950c4c4a417c4bc30_Vector_20_3_.svg" alt="mail icon" />
                        </div>
                      </div>
                      <div className="relative w-full xl:w-auto">
                        <button
                          type="submit"
                          className="w-full cursor-pointer rounded-lg bg-lime px-9 py-[18px] whitespace-nowrap text-black transition-colors duration-300 hover:bg-section xl:w-auto"
                        >
                          Subscribe
                        </button>
                      </div>
                    </form>
                  )}
                </div>
                <div className="text-white">
                  Get product news, tips and special offers from Stockogen in your inbox.
                </div>
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-[1fr_2fr] gap-[50px] border-t border-white/25 max-lg:grid-cols-1 max-lg:gap-5 min-[1440px]:gap-[100px] min-[1920px]:gap-[150px]">
            <div className="border-r border-white/25 max-lg:border-r-0">
              <div className="pt-10">
                <div className="flex pt-[5px] pb-[138px] max-lg:pb-5">
                  <Link href="/" className="inline-block">
                    <img src="/images/stockogen-logo-light.png" alt="Stockogen" className="h-10 w-auto" />
                  </Link>
                </div>
                <div className="text-white">Simplify Stock Management with Smarter Tools.</div>
              </div>
            </div>

            <div className="grid grid-cols-3 items-start gap-[50px] max-lg:grid-cols-[1.5fr_1fr_1fr] max-lg:gap-5 max-md:grid-cols-1 max-md:gap-2.5 min-[1440px]:gap-20 min-[1920px]:gap-[100px]">
              <div className="pt-10 pb-[130px] max-lg:pt-5 max-lg:pb-0">
                <div>
                  <div className={heading}>Contact</div>
                  <div className="flex flex-col gap-2.5 pt-[30px] max-md:pt-5">
                    <a href="tel:+919547578920" className={mutedLink}>
                      +91 95475 78920
                    </a>
                    <a href="mailto:info@stockogen.com" className={mutedLink}>
                      info@stockogen.com
                    </a>
                  </div>
                </div>
                <div className="pt-[50px] max-lg:pt-5 max-md:pt-[30px]">
                  <div className={heading}>Address</div>
                  <div
                    className={`${about ? "text-white hover:text-white" : mutedLink} pt-5 max-lg:pt-2.5 max-md:pt-5`}
                  >
                    Block No 4/4E, Clubtown Housing Complex, VIP Road, Teghoria
                  </div>
                </div>
              </div>

              <div className="pt-10 max-lg:pt-5">
                <div className={heading}>Company</div>
                <div className="flex flex-col gap-[30px] pt-[25px] max-lg:gap-2.5 max-lg:pt-[15px] max-md:pt-5">
                  {quickLinks.map((l) => (
                    <Link key={l.label} href={l.href} className={mutedLink}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-10 max-lg:pt-5 max-lg:pb-10">
                <div className={heading}>Support</div>
                <div className="flex flex-col gap-[30px] pt-[25px] max-lg:gap-2.5 max-lg:pt-[15px] max-md:pt-5">
                  {utilityLinks.map((l) => (
                    <Link key={l.label} href={l.href} className={mutedLink}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom bar (outside the black card) */}
        <div className="flex items-center justify-between px-10 py-[25px] max-lg:flex-col max-lg:justify-center max-lg:gap-5 max-lg:p-5">
          <div className="text-center text-black">
            &copy; 2026 <span className="text-black">Stockogen</span>. All rights reserved.
          </div>
          <div className="flex gap-5 max-[479px]:flex-col">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-[30px] border border-black bg-white px-[18px] py-[5px] text-black transition-[background-color,color] duration-500 ease-in-out hover:bg-black hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


