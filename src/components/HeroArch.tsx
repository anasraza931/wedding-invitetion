"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BRIDE, GROOM, IMG } from "@/lib/wedding";
import { ArabesqueCorner, Bismillah, ChevronDown, LanternIcon, MosqueIcon } from "./Icons";
import Typewriter from "./Typewriter";

export default function HeroArch({ active }: { active: boolean }) {
  const [scrollY, setScrollY] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    if (!active) return;
    const onScroll = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame.current);
    };
  }, [active]);

  const p = Math.min(scrollY, 700);

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-ivory px-4 py-16"
    >
      {/* parallax backdrop */}
      <div
        className="absolute -inset-x-4 -top-16 bottom-0 -z-10 overflow-hidden will-change-transform"
        style={{ transform: `translate3d(0, ${p * 0.16}px, 0)` }}
      >
        <Image
          src={IMG.heroPalace}
          alt="Udaipur City Palace reflected on Lake Pichola at dusk"
          fill
          priority
          sizes="100vw"
          className="anim-zoom object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/70 via-ivory/86 to-ivory" />
        <div className="pattern-islamic absolute inset-0 opacity-[0.14]" />
      </div>

      {/* corner ornaments */}
      <ArabesqueCorner className="absolute left-2 top-2 w-16 opacity-70 sm:w-24" />
      <ArabesqueCorner className="absolute right-2 top-2 w-16 opacity-70 sm:w-24" flip />
      <ArabesqueCorner className="absolute bottom-2 left-2 w-16 rotate-[270deg] opacity-50 sm:w-24" />
      <ArabesqueCorner className="absolute bottom-2 right-2 w-16 rotate-180 opacity-50 sm:w-24" />

      {/* floating lanterns */}
      <div
        className="pointer-events-none absolute left-[6%] top-[16%] hidden text-gold-500/45 sm:block"
        style={{ transform: `translateY(${-p * 0.08}px)` }}
      >
        <LanternIcon className="anim-float size-14" />
      </div>
      <div
        className="pointer-events-none absolute right-[7%] top-[24%] hidden text-gold-500/40 sm:block"
        style={{ transform: `translateY(${-p * 0.05}px)` }}
      >
        <span className="anim-float block" style={{ animationDelay: "1.6s" }}>
          <MosqueIcon className="size-16" />
        </span>
      </div>

      {/* the arch */}
      <div
        className="relative w-full max-w-[380px] sm:max-w-[440px]"
        style={{ transform: `translateY(${p * -0.06}px)` }}
      >
        <div className=" gold-rule absolute -top-6 left-1/2 w-24 -translate-x-1/2" />
        <div
          className="glass-ivory relative overflow-hidden border-2 border-gold-500 px-6 pb-8 pt-10 text-center shadow-luxe sm:px-9 sm:pt-12"
          style={{ borderRadius: "50% 50% 14px 14px / 24% 24% 14px 14px" }}
        >
          <span className="pattern-stars pointer-events-none absolute inset-0 opacity-25" aria-hidden />
          <span
            className="pointer-events-none absolute inset-[10px] border border-gold-500/40"
            style={{ borderRadius: "50% 50% 10px 10px / 24% 24% 10px 10px" }}
            aria-hidden
          />

          {/* keystone jewel */}
          <span className=" absolute -top-4 left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full border-2 border-gold-500 bg-wine-600 shadow-[0_0_18px_rgba(201,168,108,0.5)]">
            <svg viewBox="0 0 24 24" className="size-4 text-gold-300" fill="currentColor" aria-hidden>
              <path d="M15.6 2.6a9.6 9.6 0 1 0 5.8 15.3 7.6 7.6 0 0 1-5.8-15.3Z" />
            </svg>
          </span>

          <div className="relative">
            <Bismillah
              className={`mb-3 text-[15px] text-wine-600/85 transition-all duration-1000 ${
                active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            />

            <p
              className="anim-blur-in text-[9.5px] uppercase tracking-[0.36em] text-wine-500/70 sm:text-[10.5px]"
              style={{ animationDelay: "0.35s" }}
            >
              Together with their families
            </p>

            <h1 className="mt-4 font-display text-[2.1rem] leading-[1.1] sm:text-[2.6rem]">
  <span
    className={`inline-block text-gilt transition-all duration-[2500ms] ease-in-out ${
      active
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-4"
    }`}
  >
    {GROOM.name}
  </span>
</h1>
            <p
              className="anim-blur-in mt-1.5 text-[11px] tracking-wide text-wine-800/60"
              style={{ animationDelay: "1.9s" }}
            >
              {GROOM.parents}
            </p>

            <p
              className="anim-blur-in my-3 font-display text-xl italic text-wine-300"
              style={{ animationDelay: "2.1s" }}
            >
              &amp;
            </p>

            <h1 className="mt-4 font-display text-[2.1rem] leading-[1.1] sm:text-[2.6rem]">
  <span
    className={`inline-block text-gilt transition-all duration-[2500ms] ease-in-out ${
      active
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-4"
    }`}
  >
    {BRIDE.name}
  </span>
</h1>
            <p
              className="anim-blur-in mt-1.5 text-[11px] tracking-wide text-wine-800/60"
              style={{ animationDelay: "3.6s" }}
            >
              {BRIDE.parents}
            </p>

            <div
              className="anim-blur-in mx-auto my-5 h-px w-2/3 bg-gradient-to-r from-transparent via-gold-500 to-transparent"
              style={{ animationDelay: "3.8s" }}
            />

            <p
              className="anim-blur-in mx-auto max-w-[16rem] text-[12.5px] leading-relaxed text-wine-800/75"
              style={{ animationDelay: "4s" }}
            >
              request the honour of your presence at the{" "}
              <span className="font-display italic text-wine-600">Nikah &amp; Walima</span> 
              
            </p>

            <div
              className="anim-blur-in mt-5 flex flex-wrap items-center justify-center gap-2"
              style={{ animationDelay: "4.3s" }}
            >
              <span className="rounded-full border border-gold-500/50 bg-wine-600/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-wine-600">
                Wed · 06 January 2027
              </span>
              <span className="rounded-full border border-gold-500/50 bg-wine-600/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-wine-600">
                7:00 PM IST
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#save-the-date"
        className={`anim-bounce-soft absolute bottom-6 left-1/2 flex flex-col items-center gap-1 text-wine-600/70 transition-opacity duration-700 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Scroll to Save the Date"
      >
        <span className="text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-5" />
      </a>
    </section>
  );
}
