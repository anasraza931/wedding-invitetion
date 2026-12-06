"use client";

import { useEffect, useMemo, useState } from "react";
import { WEDDING_ISO } from "@/lib/wedding";

type Parts = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

function diff(): Parts {
  const target = new Date(WEDDING_ISO).getTime();
  const delta = Math.max(0, target - Date.now());
  return {
    days: Math.floor(delta / 86_400_000),
    hours: Math.floor((delta % 86_400_000) / 3_600_000),
    minutes: Math.floor((delta % 3_600_000) / 60_000),
    seconds: Math.floor((delta % 60_000) / 1000),
    done: delta === 0,
  };
}

function Unit({ value, label, dark }: { value: string; label: string; dark?: boolean }) {
  return (
    <div
      className={`relative flex min-w-[62px] flex-1 flex-col items-center overflow-hidden rounded-2xl border px-2 py-2.5 sm:min-w-[74px] ${
        dark
          ? "border-gold-500/35 bg-wine-900/45"
          : "border-gold-500/45 bg-white/70 shadow-[0_8px_22px_-14px_rgba(110,31,47,0.5)]"
      }`}
    >
      <span className="pattern-islamic pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
      <span
        key={value}
        className={`tick-flip font-display text-[1.6rem] font-semibold leading-none tabular-nums sm:text-[1.9rem] ${
          dark ? "text-gilt-dark" : "text-gilt"
        }`}
      >
        {value}
      </span>
      <span
        className={`mt-1.5 text-[8.5px] font-medium uppercase tracking-[0.18em] sm:text-[9.5px] ${
          dark ? "text-gold-300/80" : "text-wine-500/70"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export default function Countdown({ dark = false }: { dark?: boolean }) {
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    // Deferred so the first paint stays identical on server and client.
    let interval = 0;
    const kickoff = window.setTimeout(() => {
      setParts(diff());
      interval = window.setInterval(() => setParts(diff()), 1000);
    }, 0);
    return () => {
      window.clearTimeout(kickoff);
      if (interval) window.clearInterval(interval);
    };
  }, []);

  const shown = useMemo(
    () =>
      parts ?? {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        done: false,
      },
    [parts],
  );

  return (
    <div className="w-full">
      <div className="flex gap-2 sm:gap-3">
        <Unit value={String(shown.days)} label="Days" dark={dark} />
        <Unit value={String(shown.hours).padStart(2, "0")} label="Hours" dark={dark} />
        <Unit value={String(shown.minutes).padStart(2, "0")} label="Minutes" dark={dark} />
        <Unit value={String(shown.seconds).padStart(2, "0")} label="Seconds" dark={dark} />
      </div>
      <p
        className={`mt-2.5 text-center text-[10px] uppercase tracking-[0.22em] ${
          dark ? "text-gold-300/60" : "text-wine-500/55"
        }`}
      >
        {shown.done ? "Today is the day — MashaAllah!" : ""}
      </p>
    </div>
  );
}
