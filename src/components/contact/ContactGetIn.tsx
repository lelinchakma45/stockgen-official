"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const IMG = "/images/";

const FIELD =
  "block box-border h-[71px] w-full rounded-none border-0 border-b border-solid border-[#fff3] bg-transparent py-[35px] pr-3 pl-0 font-sans text-[14px] leading-5 text-white outline-none transition-all placeholder:font-display placeholder:text-[14px] placeholder:leading-7 placeholder:tracking-[1.6px] placeholder:text-white placeholder:uppercase";

const QUESTIONS = [
  {
    icon: "6756d4a26f08670cc2460846_Group_201009002934.svg",
    title: "24/7 Support",
  },
  {
    icon: "6756d49e73a7075ca122a497_Group_201009002935.svg",
    title: "Quick Onboarding",
  },
];

export default function ContactGetIn() {
  const root = useRef<HTMLElement>(null);
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [agree, setAgree] = useState(false);
  const [focus, setFocus] = useState(false);
  const [done, setDone] = useState(false);

  const set =
    (k: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [k]: e.target.value }));

  useGSAP(
    () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const els = gsap.utils.toArray<HTMLElement>("[data-in]");
      if (reduce) {
        gsap.set(els, { opacity: 1 });
        return;
      }

      // Webflow IX2 SCROLL_INTO_VIEW (offset 12%): slide in from bottom, 1s outQuart, per-element delay.
      els.forEach((el) => {
        const tween = gsap.fromTo(
          el,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power4.out",
            delay: Number(el.dataset.in) / 1000,
            paused: true,
          },
        );
        ScrollTrigger.create({
          trigger: el.parentElement ?? el,
          start: "top 88%",
          once: true,
          onEnter: () => tween.play(),
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="px-[15px] text-[17px] leading-[27px] text-body"
    >
      <div className="mx-auto w-full max-w-site">
        <div className="mx-auto flex max-w-[1188px] items-center justify-center gap-[100px] pb-[60px] max-[991px]:max-w-full max-[991px]:flex-col max-[991px]:items-start max-[991px]:gap-10 max-[991px]:pb-[30px]">
          {/* ---------- form ---------- */}
          <div className="flex-1 rounded-[15px] bg-black px-10 py-[50px] max-[991px]:w-full max-[991px]:py-10 max-[479px]:px-2.5 max-[479px]:py-5">
            <div className="mb-[15px]">
              {done ? (
                <div className="bg-white p-5 text-center text-black">
                  <div>Thank you! Your submission has been received!</div>
                </div>
              ) : (
                <form
                  className="m-0 flex flex-col items-start justify-start"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setDone(true);
                  }}
                >
                  <div className="w-full">
                    <input
                      className={FIELD}
                      maxLength={256}
                      name="name"
                      placeholder="Full Name*"
                      type="text"
                      value={values.name}
                      onChange={set("name")}
                    />
                  </div>
                  <div className="w-full">
                    <input
                      className={FIELD}
                      maxLength={256}
                      name="email"
                      placeholder="Email*"
                      type="email"
                      value={values.email}
                      onChange={set("email")}
                    />
                  </div>
                  <div className="w-full">
                    <input
                      className={FIELD}
                      maxLength={256}
                      name="phone"
                      placeholder="Phone*"
                      type="tel"
                      value={values.phone}
                      onChange={set("phone")}
                    />
                  </div>
                  <div className="w-full">
                    <input
                      className={FIELD}
                      maxLength={256}
                      name="subject"
                      placeholder="Subject*"
                      type="text"
                      value={values.subject}
                      onChange={set("subject")}
                    />
                  </div>
                  <div className="w-full">
                    <textarea
                      name="message"
                      maxLength={5000}
                      placeholder="Message*"
                      value={values.message}
                      onChange={set("message")}
                      className="mb-2.5 box-border block h-[140px] min-h-[140px] w-full resize rounded-none border-0 border-b border-solid border-[#ffffff4d] bg-transparent pt-[30px] pr-3 pb-2 pl-0 font-sans text-[14px] leading-5 text-white outline-none transition-all placeholder:font-display placeholder:text-[14px] placeholder:leading-7 placeholder:tracking-[1.6px] placeholder:text-white placeholder:uppercase"
                    />
                  </div>
                  <label className="relative mb-0 flex cursor-pointer items-center justify-start gap-5 pt-[30px] pr-5 pb-10">
                    <div
                      className={`box-border size-[22px] flex-none border border-solid ${
                        agree
                          ? "rounded-none border-[#d4f27a] bg-[url('/images/674d371184457bd0e78d4445_Group_201009002474_20_2_.svg')] bg-cover bg-center"
                          : "rounded-[2px] border-white"
                      } ${focus ? "shadow-[0_0_3px_1px_#d4f27a]" : ""}`}
                    />
                    <input
                      type="checkbox"
                      name="terms"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                      onFocus={() => setFocus(true)}
                      onBlur={() => setFocus(false)}
                      className="absolute -z-1 opacity-0"
                    />
                    <span className="font-display text-[14px] leading-7 tracking-[1.6px] text-white uppercase">
                      I agree to the{" "}
                      <span className="text-white">terms and conditions</span>
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      type="submit"
                      value="Submit"
                      className="box-border flex cursor-pointer appearance-none items-center justify-center gap-[15px] rounded-lg border-0 bg-lime py-[15px] pr-[50px] pl-[30px] font-sans text-[17px] leading-[27px] text-black"
                    />
                    <div className="pointer-events-none absolute right-[18%] bottom-[28%]">
                      <img
                        width={11}
                        height={9}
                        alt="arrow"
                        src={`${IMG}673c8b34828bbdede32aeded_Arrow_201_20_1_.svg`}
                        className="inline-block max-w-full align-middle"
                      />
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* ---------- text ---------- */}
          <div>
            <div className="flex flex-col gap-10 max-[991px]:w-full max-[991px]:gap-5">
              <div>
                <div className="max-w-[393px] pb-5 max-[991px]:max-w-full max-[991px]:pb-2.5">
                  <h2
                    data-in="100"
                    style={{ opacity: 0 }}
                    className="m-0 font-display text-[35px] leading-[1.22] font-normal text-black capitalize max-[767px]:text-[28px] min-[1280px]:text-[45px]"
                  >
                    Let&rsquo;s Catch Up!
                  </h2>
                </div>
                <div className="max-w-[410px] max-[991px]:max-w-full">
                  <p data-in="200" style={{ opacity: 0 }} className="m-0">
                    Tell us about your business and we will show you how Stockogen can simplify your stock, sales and billing.
                  </p>
                </div>
              </div>
              {QUESTIONS.map((q) => (
                <div key={q.title}>
                  <div className="flex max-w-[302px] items-center justify-start gap-5 border-b border-[#0003] pb-5 max-[991px]:max-w-full">
                    <img
                      src={`${IMG}${q.icon}`}
                      width={53}
                      height={54}
                      alt="icon"
                      className="inline-block max-w-full align-middle"
                    />
                    <div className="max-w-[134px] max-[767px]:max-w-full">
                      <div className="font-display text-[20px] text-black capitalize max-[479px]:text-[18px]">
                        {q.title}
                      </div>
                    </div>
                  </div>
                  <div className="max-w-[300px] pt-5 max-[767px]:max-w-full">
                    <div>
                      Our friendly team is ready to help you every step of the way.
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- details ---------- */}
        <div
          data-in="300"
          style={{ opacity: 0 }}
          className="mx-auto grid max-w-[1188px] grid-cols-3 rounded-[15px] bg-[#0000000f] max-[767px]:grid-cols-1 max-[767px]:py-5"
        >
          <>
            <Box label="EMAIL" border>
              <a href="mailto:info@stockogen.com" className={H4}>
                info@stockogen.com
              </a>
            </Box>
            <Box label="PHONE" border>
              <a href="tel:+919547578920" className={`${H4} capitalize`}>
                +91 95475 78920
              </a>
            </Box>
            <Box label="LOCATION">
              <div className={`${H4} max-w-[257px] text-center capitalize`}>
                Block No 4/4E, Clubtown Housing Complex, VIP Road, Teghoria
              </div>
            </Box>
          </>
        </div>
      </div>
    </section>
  );
}

const H4 =
  "font-display text-[22px] leading-[1.4] text-black max-[991px]:text-[20px]";

function Box({
  label,
  border,
  children,
}: {
  label: string;
  border?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-[15px] px-0 py-10 max-[991px]:px-2.5 max-[767px]:gap-0 max-[767px]:py-2.5 ${
        border ? "border-r border-[#0003] max-[767px]:border-r-0" : ""
      }`}
    >
      <div className="font-display text-[14px] tracking-[1.3px] text-black">
        {label}
      </div>
      {children}
    </div>
  );
}
