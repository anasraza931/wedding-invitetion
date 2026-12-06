"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { IMG } from "@/lib/wedding";
import { ChevronLeft, ChevronRight, CloseIcon } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./Section";

type Shot = { src: string; title: string; caption: string; span: string };

const SHOTS: Shot[] = [
  {
    src: IMG.nikahCouple,
    title: "Nikah",
    caption: "Two souls, one covenant — signed before Allah and family.",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: IMG.mehndiJewel,
    title: "Mehndi",
    caption: "Henna that darkens with every blessing whispered over it.",
    span: "",
  },
  {
    src: IMG.haldiJoy,
    title: "Haldi",
    caption: "Turmeric, marigold and laughter in the family courtyard.",
    span: "",
  },
  {
    src: IMG.baraatHorse,
    title: "Baraat",
    caption: "The groom rides in with drums, dhol and an entire mohalla.",
    span: "sm:row-span-2",
  },
  {
src: IMG.chandelier,
    title: "Mehfil",
    caption: "Sufiana kalaam, harmonium and chai that never runs out.",
    span: "",
  },
  {
    src: IMG.lantern,
    title: "Noor",
    caption: "Lantern light over the lawn — the colour of our invitation.",
    span: "",
  },
  {
src: IMG.mehndiJewel,
    title: "Bride",
    caption: "Her hands carry the names of everyone she loves.",
    span: "",
  },
  {
    src: IMG.chandelier,
    title: "Walima Hall",
    caption: "Gilded arches for the feast that follows the vows.",
    span: "sm:col-span-2",
  },
  {
src: IMG.heroPalace,
    title: "Udaipur",
    caption: "The city of lakes hosts us for three days of celebration.",
    span: "",
  },
];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback((delta: number) => {
    setOpen((prev) => (prev == null ? prev : (prev + delta + SHOTS.length) % SHOTS.length));
  }, []);

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  const current = open == null ? null : SHOTS[open];

  return (
    <Section id="gallery" tone="ivory">
      <SectionHeading
        eyebrow="Moments of the week"
        title="Gallery"
        subtitle="A glimpse of the rites we will celebrate — tap any frame to enlarge it."
      />

      <div className="mx-auto grid w-full max-w-4xl auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[170px] sm:grid-cols-4 sm:gap-4">
        {SHOTS.map((s, i) => (
          <Reveal
            key={s.title}
            delay={Math.min(i, 6) * 70}
            variant="scale"
            className={`${s.span} min-h-0`}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block h-full w-full overflow-hidden rounded-[18px] border border-gold-500/50 shadow-[0_10px_26px_-20px_rgba(110,31,47,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              aria-label={`Enlarge ${s.title}`}
            >
              <Image
                src={s.src}
                alt={s.title}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                loading="lazy"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-wine-900/85 via-wine-900/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 translate-y-1 p-3 text-left transition-transform duration-500 group-hover:translate-y-0">
                <span className="block font-display text-[14px] leading-none text-gold-200">
                  {s.title}
                </span>
                <span className="mt-1 block max-h-0 overflow-hidden text-[10.5px] leading-snug text-gold-100/75 transition-all duration-500 group-hover:max-h-16">
                  {s.caption}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-wine-900/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} — enlarged`}
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-gold-500/50 bg-wine-800/80 text-gold-200 transition-transform hover:scale-110"
          >
            <CloseIcon className="size-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 z-10 grid size-11 place-items-center rounded-full border border-gold-500/50 bg-wine-800/80 text-gold-200 transition-transform hover:scale-110 sm:left-6"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next image"
            className="absolute right-3 z-10 grid size-11 place-items-center rounded-full border border-gold-500/50 bg-wine-800/80 text-gold-200 transition-transform hover:scale-110 sm:right-6"
          >
            <ChevronRight className="size-5" />
          </button>

          <figure
            className="relative w-full max-w-2xl overflow-hidden rounded-[22px] border-2 border-gold-500/70 bg-wine-800 shadow-luxe"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={current.src}
                alt={current.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
            <figcaption className="px-5 py-4 text-center">
              <p className="font-display text-[1.2rem] text-gilt-dark">{current.title}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-gold-100/70">{current.caption}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-gold-400/60">
                {(open ?? 0) + 1} / {SHOTS.length} · use ← → or Esc
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </Section>
  );
}
