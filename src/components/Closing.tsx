"use client";

import Image from "next/image";
import { confettiBurst, petalRain } from "@/lib/celebrate";
import { BRIDE, GROOM, IMG, VENUE } from "@/lib/wedding";
import { Bismillah, ChevronDown, CrescentIcon, FiligreeDivider, HeartIcon } from "./Icons";
import Reveal from "./Reveal";
import { useToast } from "./Toast";

export default function Closing() {
  const toast = useToast();

  return (
    <section
      id="closing"
      className="relative isolate overflow-hidden bg-gradient-to-b from-wine-800 via-wine-700 to-wine-900 px-5 pb-28 pt-20 text-center sm:px-8 sm:pb-32 sm:pt-28"
    >
      <div className="pattern-islamic pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,108,0.25), transparent 70%)" }}
        aria-hidden
      />

      {/* backdrop photo */}
      

      <div className="relative mx-auto flex max-w-md flex-col items-center">
        <Reveal>
          <CrescentIcon className="mx-auto size-9 text-gold-400 drop-shadow-[0_0_14px_rgba(201,168,108,0.55)]" />
        </Reveal>

        <Reveal delay={90}>
          <Bismillah className="mt-4 text-[16px] text-gold-300/90" />
        </Reveal>

        <Reveal delay={150}>
          <p className="mt-6 text-[10px] uppercase tracking-[0.4em] text-gold-400/75">
            With love &amp; duas
          </p>
        </Reveal>

        <Reveal delay={200}>
          <h2 className="mt-3 font-display text-[2rem] leading-tight text-gilt-dark sm:text-[2.4rem]">
            We can’t wait to celebrate with you
          </h2>
        </Reveal>

        <Reveal delay={260} className="mt-5 w-full max-w-xs">
          <FiligreeDivider className="mx-auto h-7 w-full opacity-80" />
        </Reveal>

        <Reveal delay={320}>
          <p className="mt-5 text-[13px] leading-relaxed text-gold-100/75">
            May Allah accept our union, bless our families, and keep you all in our joy.
            <br />
            <span className="font-display text-[15px] italic text-gold-200">
              — {GROOM.name.split(" ")[0]} &amp; {BRIDE.name}
            </span>
          </p>
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-[10px] uppercase tracking-[0.22em] text-gold-300/70">
            <span className="rounded-full border border-gold-500/40 px-3 py-1.5">06 · 01 · 2027</span>
            <span className="rounded-full border border-gold-500/40 px-3 py-1.5">7:00 PM IST</span>
            <span className="rounded-full border border-gold-500/40 px-3 py-1.5">
              {VENUE.name}, Dabok
            </span>
          </div>
        </Reveal>

        <Reveal delay={440}>
          <button
            type="button"
            onClick={(e) => {
              confettiBurst(e.clientX, e.clientY, 46);
              petalRain(14);
              toast.show("See you at the Nikah! 🖋️");
            }}
            className="shimmer relative mt-8 flex items-center gap-2 overflow-hidden rounded-full border border-gold-500/60 bg-gold-500/12 px-6 py-3.5 text-[12.5px] font-medium tracking-[0.14em] text-gold-200 transition-all hover:bg-gold-500/22 active:scale-[0.97]"
          >
            <HeartIcon className="size-4 text-wine-300" />
            Celebrate with us
          </button>
        </Reveal>

        <Reveal delay={500}>
          <p className="mt-10 font-display text-[13px] italic text-gold-300/55">
            The sheikh families
          </p>
        </Reveal>

        <Reveal delay={560}>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-8 flex flex-col items-center gap-1 text-gold-400/60 transition-colors hover:text-gold-300"
            aria-label="Back to top"
          >
            <span className="text-[9px] uppercase tracking-[0.3em]">Back to top</span>
            <ChevronDown className="size-5 rotate-180" />
          </button>
        </Reveal>

        <p className="mt-10 text-[10px] leading-relaxed text-gold-300/35">
          Made with love for Suhel Khan &amp; Noshin Bano  · Udaipur, Rajasthan
          <br />
          Wedding Invitation © 2027
        </p>
      </div>
    </section>
  );
}
