"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { confettiBurst } from "@/lib/celebrate";
import { downloadIcs, googleCalendarUrl, VENUE, WEDDING_ISO } from "@/lib/wedding";
import Countdown from "./Countdown";
import { CalendarIcon, CheckIcon, ChevronDown, GoogleIcon, ShareIcon, WhatsappIcon } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { useToast } from "./Toast";

const DATE_LABEL = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
}).format(new Date(WEDDING_ISO));

export default function SaveTheDate() {
  const [unrolled, setUnrolled] = useState(false);
  const [pull, setPull] = useState(0);
  const startY = useRef<number | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const toast = useToast();

  const doneRef = useRef(false);
  const doUnroll = useCallback(
    (x?: number, y?: number) => {
      if (doneRef.current) return;
      doneRef.current = true;
      setUnrolled(true);
      confettiBurst(x, y, 34);
      toast.show("Save the date — 06 January 2027 💫");
    },
    [toast],
  );

  // Safety net: the scroll opens on its own if the guest never pulls the ribbon.
  useEffect(() => {
    const node = bodyRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            window.setTimeout(() => doUnroll(), 7000);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [doUnroll]);

  function onPointerDown(e: React.PointerEvent) {
    startY.current = e.clientY;
    (e.target as Element).setPointerCapture?.(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (startY.current == null) return;
    const d = Math.max(0, e.clientY - startY.current);
    setPull(Math.min(84, d));
    if (d > 44) {
      doUnroll(e.clientX, e.clientY);
      startY.current = null;
      setPull(0);
    }
  }
  function onPointerUp() {
    startY.current = null;
    setPull(0);
  }

  function share() {
    const text = `You're invited! Nikah & Walima of Suhel Khan and Noshin Bano  — ${DATE_LABEL}, 7:00 PM at ${VENUE.name}, Udaipur.`;
    if (navigator.share) {
      navigator.share({ title: "Suhel Khan & Noshin bano ", text, url: window.location.href }).catch(() => {});
      return;
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${text} ${window.location.href}`)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <Section id="save-the-date" tone="blush">
      <SectionHeading
        eyebrow="Mark your calendar"
        title="Save the Date"
        subtitle="Pull the golden ribbon to unroll the invitation scroll."
      />

      <div className="mx-auto w-full max-w-[340px] sm:max-w-[400px]">
        <Reveal>
          <div ref={bodyRef} className="relative select-none">
            {/* top rod */}
            <div className="relative z-20 h-3.5 rounded-full bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700 shadow-[0_5px_14px_rgba(0,0,0,0.24)]">
              <span className="absolute -left-2 top-1/2 size-5 -translate-y-1/2 rounded-full border border-gold-600 bg-gradient-to-br from-gold-300 to-gold-600" />
              <span className="absolute -right-2 top-1/2 size-5 -translate-y-1/2 rounded-full border border-gold-600 bg-gradient-to-br from-gold-300 to-gold-600" />
            </div>

            {/* scroll body */}
            <div
              className="relative z-10 overflow-hidden border-x-2 border-b-2 border-gold-500 bg-gradient-to-b from-cream to-ivory transition-[max-height,opacity] duration-[1100ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{
                maxHeight: unrolled ? 560 : 0,
                borderRadius: "0 0 14px 14px",
                boxShadow: "inset 0 -14px 26px rgba(110,31,47,0.07)",
              }}
            >
              <div className="pattern-stars absolute inset-0 opacity-20" aria-hidden />
              <div className="relative px-5 py-7 text-center sm:px-7">
                <p className="text-[9.5px] uppercase tracking-[0.38em] text-wine-500/70">
                  The Wedding of
                </p>
                <p className="mt-3 font-display text-[1.7rem] leading-tight text-gilt sm:text-[2rem]">
                  {DATE_LABEL}
                </p>
                <div className="gold-rule mx-auto my-4 w-32" />
                <div className="flex flex-col gap-2 text-[12.5px] text-wine-800/75">
                 
                  <p className="flex items-center justify-center gap-2">
                    <span className="size-1.5 rounded-full bg-gold-500" />
                    Walima Reception at <strong className="font-semibold text-wine-600">7:30 PM</strong>
                  </p>
                  <p className="mt-1 font-display text-[15px] italic text-wine-600">
                    {VENUE.name}, Dabok
                  </p>
                  
                </div>

                <div className="mt-5 flex justify-center gap-3">
                  
                </div>
                
              </div>
            </div>

            {/* bottom rod */}
            <div
              className="relative z-20 h-3.5 rounded-full bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700 shadow-[0_5px_14px_rgba(0,0,0,0.24)] transition-transform duration-1000"
              style={{ transform: `translateY(${unrolled ? 0 : pull}px)` }}
            >
              {/* tassel */}
              <button
                type="button"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onClick={(e) => !unrolled && doUnroll(e.clientX, e.clientY)}
                aria-label="Pull the ribbon to unroll the invitation"
                className={`absolute left-1/2 top-full flex -translate-x-1/2 cursor-grab touch-none flex-col items-center pt-1 transition-opacity duration-500 active:cursor-grabbing ${
                  unrolled ? "pointer-events-none opacity-0" : "opacity-100"
                }`}
                style={{ transform: `translateX(-50%) translateY(${pull}px)` }}
              >
                <span className="h-5 w-[3px] rounded-full bg-gold-600" />
                <span
                  className="size-5 rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.28)]"
                  style={{ background: "radial-gradient(circle at 35% 30%, #f0e2c4, #c9a86c 60%, #a8853f)" }}
                />
                <span className="mt-1 flex gap-[3px]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="h-4 w-[2px] rounded-b bg-gold-600/80" />
                  ))}
                </span>
              </button>
            </div>

            {!unrolled && (
              <div className="pointer-events-none mt-16 flex flex-col items-center gap-1 text-wine-600/70">
                <span className="text-[9.5px] uppercase tracking-[0.3em]">Pull down</span>
                <ChevronDown className="anim-float size-5" />
              </div>
            )}
          </div>
        </Reveal>

        {/* countdown + actions */}
        <Reveal delay={120} className="mt-14">
          <Countdown />
        </Reveal>

        <Reveal delay={200} className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={(e) => {
              downloadIcs();
              confettiBurst(e.clientX, e.clientY, 18);
              toast.show("Calendar file downloaded");
            }}
            className="shimmer relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-wine-600 px-5 py-3.5 text-[13px] font-medium tracking-wide text-gold-200 shadow-card transition-transform duration-150 hover:bg-wine-700 active:scale-[0.97]"
          >
            <CalendarIcon className="size-4" />
            Add to Calendar (.ics)
          </button>

          <div className="flex gap-2.5">
            <a
              href={googleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-wine-600/20 bg-white/80 px-4 py-3 text-[12px] font-medium text-wine-600 transition-colors hover:bg-white active:scale-[0.97]"
            >
              <GoogleIcon className="size-4 text-gold-600" />
              Google
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `You're invited to Suhel Khan & Noshin's Nikah — ${DATE_LABEL}, ${VENUE.name}, Udaipur.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-wine-600/20 bg-white/80 px-4 py-3 text-[12px] font-medium text-wine-600 transition-colors hover:bg-white active:scale-[0.97]"
            >
              <WhatsappIcon className="size-4 text-[#25D366]" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={share}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-wine-600/20 bg-white/80 px-4 py-3 text-[12px] font-medium text-wine-600 transition-colors hover:bg-white active:scale-[0.97]"
            >
              <ShareIcon className="size-4 text-wine-500" />
              Share
            </button>
          </div>

          {unrolled && (
            <p className="mt-1 flex items-center justify-center gap-1.5 text-[11px] text-wine-500/70">
              <CheckIcon className="size-3.5 text-gold-600" /> Invitation scroll opened — see you there!
            </p>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
