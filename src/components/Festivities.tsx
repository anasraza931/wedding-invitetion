"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { FESTIVITIES } from "@/lib/wedding";
import { ChevronLeft, ChevronRight, ClockIcon, PinIcon } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./Section";

const COUNT = FESTIVITIES.length;

export default function Festivities() {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [boxWidth, setBoxWidth] = useState(0);

  const go = useCallback((delta: number) => {
    setIndex((prev) => (prev + delta + COUNT) % COUNT);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) setBoxWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // gentle auto-rotation until the guest takes over
  useEffect(() => {
    if (paused || dragging) return;
    const id = window.setInterval(() => go(1), 5200);
    return () => window.clearInterval(id);
  }, [paused, dragging, go]);

  // keyboard support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  function onPointerDown(e: React.PointerEvent) {
    startX.current = e.clientX;
    setDragging(true);
    setPaused(true);
    trackRef.current?.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (startX.current == null) return;
    setDrag(e.clientX - startX.current);
  }
  function onPointerUp() {
    if (startX.current == null) return;
    if (drag < -48) go(1);
    else if (drag > 48) go(-1);
    setDrag(0);
    setDragging(false);
    startX.current = null;
  }

  const dragShift = boxWidth > 0 ? (drag / boxWidth) * 100 : 0;

  const active = FESTIVITIES[index];

  const transforms = useMemo(() => {
    return FESTIVITIES.map((_, i) => {
      let offset = i - index;
      if (offset > COUNT / 2) offset -= COUNT;
      if (offset < -COUNT / 2) offset += COUNT;
      const abs = Math.abs(offset);
      const tx = offset * 58 + (abs === 0 ? dragShift : dragShift * 0.45);
      const tz = -abs * 130;
      const rotY = offset * -26 + dragShift * 0.18;
      const scale = abs === 0 ? 1 : abs === 1 ? 0.86 : 0.78;
      const opacity = abs > 2 ? 0 : abs === 0 ? 1 : abs === 1 ? 0.72 : 0.4;
      const blur = abs === 0 ? 0 : abs * 1.4;
      return {
        transform: `translate(-50%, -50%) translateX(${tx}%) translateZ(${tz}px) rotateY(${rotY}deg) scale(${scale})`,
        opacity,
        filter: `blur(${blur}px)`,
        zIndex: 30 - abs,
      };
    });
  }, [index, dragShift]);

  return (
    <Section id="festivities" tone="cream">
      <SectionHeading
        eyebrow="five days of celebration"
        title="Wedding Festivities"
        subtitle="Drag the cards, use the arrows, or your ← → keys to move through the week."
      />

      <Reveal variant="scale">
        <div
          ref={trackRef}
          className="relative mx-auto h-[430px] w-full max-w-[420px] touch-pan-y select-none sm:h-[460px]"
          style={{ perspective: "1100px" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => {
            onPointerUp();
            setPaused(false);
          }}
        >
          <div
            className="absolute inset-0"
            style={{ transformStyle: "preserve-3d", transition: dragging ? "none" : "transform 0.6s" }}
          >
            {FESTIVITIES.map((f, i) => (
              <article
                key={f.id}
                className="absolute left-1/2 top-1/2 w-[76%] max-w-[300px] overflow-hidden rounded-[22px] border-[1.5px] border-gold-500 bg-gradient-to-b from-white to-cream shadow-card"
                style={{
                  ...transforms[i],
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  transition: dragging
                    ? "none"
                    : "transform 0.62s cubic-bezier(0.22,1,0.36,1), opacity 0.62s ease, filter 0.62s ease",
                }}
                aria-hidden={i !== index}
              >
                <div className="relative h-[150px] w-full overflow-hidden">
                  <Image
                    src={f.image}
                    alt={`${f.name} — ${f.note}`}
                    fill
                    sizes="300px"
                    loading={i === 0 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-[1200ms] hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wine-900/85 via-wine-900/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3">
                    <div>
                      <p className="font-['Amiri',serif] text-[15px] leading-none text-gold-300">
                        {f.arabic}
                      </p>
                      <h3 className="mt-1 font-display text-[1.25rem] leading-none text-white">
                        {f.name}
                      </h3>
                    </div>
                    <span
                      className="grid size-9 place-items-center rounded-full border text-lg shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
                      style={{ background: f.color, borderColor: `${f.accent}88` }}
                    >
                      {f.icon}
                    </span>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-3.5">
                  <p className="text-center font-display text-[15px] text-wine-600">
                    {f.day}, {f.date}
                  </p>
                  <div className="gold-rule mx-auto my-3 w-20" />
                  <ul className="flex flex-col gap-1.5 text-[11.5px] text-wine-800/70">
                    <li className="flex items-center gap-2">
                      <ClockIcon className="size-3.5 text-gold-600" />
                      {f.time}
                    </li>
                    <li className="flex items-center gap-2">
                      <PinIcon className="size-3.5 text-gold-600" />
                      {f.place}
                    </li>
                  </ul>
                  <p className="mt-3 text-center text-[11px] italic leading-relaxed text-wine-800/55">
                    {f.note}
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      {/* controls */}
      <Reveal delay={100} className="mt-6 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => {
            setPaused(true);
            go(-1);
          }}
          aria-label="Previous festivity"
          className="grid size-10 place-items-center rounded-full border border-gold-500/50 bg-white/70 text-wine-600 transition-transform hover:bg-white active:scale-90"
        >
          <ChevronLeft className="size-5" />
        </button>

        <div className="flex items-center gap-2">
          {FESTIVITIES.map((f, i) => (
            <button
              key={f.id}
              type="button"
              aria-label={`Go to ${f.name}`}
              onClick={() => {
                setPaused(true);
                setIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-wine-600" : "w-2 bg-wine-600/25 hover:bg-wine-600/45"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setPaused(true);
            go(1);
          }}
          aria-label="Next festivity"
          className="grid size-10 place-items-center rounded-full border border-gold-500/50 bg-white/70 text-wine-600 transition-transform hover:bg-white active:scale-90"
        >
          <ChevronRight className="size-5" />
        </button>
      </Reveal>

      {/* schedule strip */}
      <Reveal delay={140} className="mx-auto mt-10 w-full max-w-3xl">
        <ol className="relative border-l border-dashed border-gold-500/60 pl-6 sm:pl-8">
          {FESTIVITIES.map((f, i) => (
            <li
              key={f.id}
              className={`group relative pb-6 last:pb-0 transition-opacity duration-300 ${
                i === index ? "opacity-100" : "opacity-60"
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setPaused(true);
                  setIndex(i);
                  document.getElementById("festivities")?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="w-full text-left"
              >
                <span
                  className={`absolute -left-[31px] top-1.5 grid size-4 place-items-center rounded-full border-2 transition-all duration-300 sm:-left-[39px] ${
                    i === index
                      ? "scale-125 border-gold-500 bg-wine-600"
                      : "border-gold-500/60 bg-ivory"
                  }`}
                >
                  {i === index && <span className="size-1.5 rounded-full bg-gold-300" />}
                </span>
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="font-display text-[15px] text-wine-600">{f.name}</span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-wine-800/45">
                    {f.day} · {f.time}
                  </span>
                </span>
                <span className="mt-0.5 block text-[11.5px] text-wine-800/55">
                  {f.date} — {f.place}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">
          Showing {active.name}, {active.day} {active.date} at {active.time}.
        </p>
      </Reveal>
    </Section>
  );
}
