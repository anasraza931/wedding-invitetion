"use client";

import Image from "next/image";
import { IMG, VENUE, WEDDING_ISO } from "@/lib/wedding";
import Countdown from "./Countdown";
import { ClockIcon, LanternIcon, PinIcon, RingsIcon, SparkIcon } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./Section";

const DATE_LABEL = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
}).format(new Date(WEDDING_ISO));

const SPARKLES = [
  { top: "14%", left: "10%", delay: "0s" },
  { top: "26%", right: "12%", delay: "0.6s" },
  { bottom: "22%", left: "18%", delay: "1.2s" },
  { bottom: "38%", right: "9%", delay: "0.3s" },
  { top: "52%", left: "46%", delay: "1.8s" },
] as const;



export default function Reception() {
  return (
    <Section id="reception" tone="wine">
      <div className="pattern-islamic pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(201,168,108,0.22), transparent 55%)" }}
        aria-hidden
      />

      <div className="relative">
        <SectionHeading
          dark
          eyebrow="You are our guest of honour"
          title="The Grand Walima"
          subtitle="A feast under a canopy of lanterns, with family on both sides of the table."
        />

        <Reveal variant="scale">
          <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[26px] border-2 border-gold-500 bg-gradient-to-b from-wine-700 via-wine-600 to-wine-800 p-[1.5px] shadow-luxe">
            <div className="relative overflow-hidden rounded-[24px] bg-wine-800/70">
              {/* sparkles */}
              {SPARKLES.map((s, i) => (
                <span
                  key={i}
                  className="anim-sparkle absolute size-1.5 rounded-full bg-gold-300"
                  style={{
                    top: "top" in s ? s.top : undefined,
                    bottom: "bottom" in s ? s.bottom : undefined,
                    left: "left" in s ? s.left : undefined,
                    right: "right" in s ? s.right : undefined,
                    animationDelay: s.delay,
                    boxShadow: "0 0 8px rgba(232,213,163,0.9)",
                  }}
                  aria-hidden
                />
              ))}

              <div className="relative h-[190px] w-full overflow-hidden">
                <Image
                  src="/image/ratijajran.png"
                  alt="Walima reception table lit with candles and roses"
                  fill
                  sizes="(max-width: 640px) 100vw, 420px"
                  className="anim-zoom object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-900 via-wine-900/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4">
                  <LanternIcon className="size-7 text-gold-400" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.34em] text-gold-300/85">
                      Walima Reception
                    </p>
                    <p className="font-display text-[1.15rem] text-gilt-dark">{DATE_LABEL}</p>
                  </div>
                </div>
              </div>

              <div className="relative px-6 pb-7 pt-5 text-center">
                <RingsIcon className="mx-auto size-7 text-gold-400" />
                <p className="mt-3 font-display text-[1.55rem] leading-tight text-gilt-dark">
                 Dinner 7:30 PM
                </p>
                <div className="gold-rule mx-auto my-4 w-28" />

                <div className="flex flex-col gap-2 text-left">
                  <p className="flex items-start gap-2.5 text-[12.5px] text-gold-100/85">
                    <PinIcon className="mt-[1px] size-4 text-gold-400" />
                    <span>
                      {VENUE.name} — {VENUE.line1}, {VENUE.line2}, {VENUE.city}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5 text-[12.5px] text-gold-100/85">
                    <ClockIcon className="mt-[1px] size-4 text-gold-400" />
                    <span>Doors and mehmaan-nawazi from 6:30 PM, IST</span>
                  </p>
                </div>

                
              </div>
            </div>
          </div>
        </Reveal>

        {/* menu */}
        <Reveal delay={120} className="mx-auto mt-10 w-full max-w-2xl">
          <p className="mb-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.34em] text-gold-400/80">
            <SparkIcon className="size-3.5" /> On the table <SparkIcon className="size-3.5" />
          </p>
          
        </Reveal>

        {/* countdown */}
        <Reveal delay={160} className="mx-auto mt-10 w-full max-w-sm">
          <Countdown dark />
        </Reveal>
      </div>
    </Section>
  );
}
