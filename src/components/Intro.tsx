"use client";

import { useEffect, useRef, useState } from "react";
import { confettiBurst, petalRain } from "@/lib/celebrate";
import { BRIDE, GROOM } from "@/lib/wedding";

type IntroProps = {
  ready: boolean;
  progress: number;
  onOpen: () => void;
};

function Rose({ className = "", tone = "#c0707a" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="30" fill={tone} opacity="0.95" />
      <circle cx="50" cy="50" r="20" fill="#a05058" opacity="0.9" />
      <circle cx="50" cy="50" r="11" fill="#8a3840" opacity="0.9" />
      <path d="M50 50c8-14 22-16 30-8" stroke="#4f7a52" strokeWidth="3" fill="none" opacity="0.7" />
      <ellipse cx="82" cy="40" rx="12" ry="6" fill="#4f7a52" opacity="0.55" transform="rotate(-18 82 40)" />
    </svg>
  );
}

function Marigold({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 90" className={className} aria-hidden>
      <line x1="15" y1="0" x2="15" y2="86" stroke="#8a6a20" strokeWidth="1.4" />
      <circle cx="15" cy="14" r="10" fill="#e8a020" />
      <circle cx="15" cy="14" r="5" fill="#c87818" />
      <circle cx="15" cy="40" r="7.5" fill="#f0b030" />
      <circle cx="15" cy="40" r="3.5" fill="#c87818" />
      <circle cx="15" cy="62" r="6" fill="#e8a020" />
      <circle cx="15" cy="82" r="4.5" fill="#f0b030" />
    </svg>
  );
}

export default function Intro({ ready, progress, onOpen }: IntroProps) {
  const [opened, setOpened] = useState(false);
  const [gone, setGone] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const openedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setTilt({ x: nx, y: ny });
      });
    };

    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      setTilt({ x: Math.max(-1, Math.min(1, e.gamma / 28)), y: Math.max(-1, Math.min(1, (e.beta - 45) / 40)) });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onTilt, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, []);

  function open() {
    if (openedRef.current || !ready) return;
    openedRef.current = true;
    setOpened(true);
    petalRain(20);

    const rect = wrapRef.current?.getBoundingClientRect();
    confettiBurst(
      rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
      rect ? rect.top + rect.height / 2 : window.innerHeight / 2,
      34,
    );

    window.setTimeout(() => onOpen(), 1250);
    window.setTimeout(() => setGone(true), 2400);
  }

  const pct = Math.min(100, Math.round(progress * 100));

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden transition-opacity duration-[900ms] ${
        opened ? "pointer-events-none opacity-0" : "opacity-100"
      } ${gone ? "hidden" : ""}`}
      style={{
        background:
          "radial-gradient(ellipse at 50% 38%, #6e1f2f 0%, #521723 45%, #35101a 100%)",
      }}
    >
      {/* islamic lattice overlay */}
      <div className="pattern-islamic absolute inset-0 opacity-[0.12]" aria-hidden />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 120%, rgba(201,168,108,0.28), transparent 60%)",
        }}
        aria-hidden
      />

      {/* hanging marigold strings */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between px-4">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="anim-sway"
            style={{ animationDelay: `${i * 0.45}s`, animationDuration: `${4.4 + i * 0.4}s` }}
          >
            <Marigold className="w-5 opacity-80 sm:w-6" />
          </div>
        ))}
      </div>

      {/* parallax roses */}
      <Rose
        className="pointer-events-none absolute -left-8 top-[14%] w-24 opacity-70 sm:w-32"
        tone="#c0707a"
      />
      <Rose
        className="pointer-events-none absolute -right-10 bottom-[16%] w-28 opacity-60 sm:w-40"
        tone="#d08088"
      />
      <Rose
        className="pointer-events-none absolute right-[8%] top-[22%] w-14 opacity-45 sm:w-20"
        tone="#c87880"
      />

      {/* book */}
      <div className="relative flex h-full w-full items-center justify-center px-6" style={{ perspective: "1400px" }}>
        <div
          ref={wrapRef}
          className="relative transition-[transform,opacity] duration-[1300ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{
            width: "min(80vw, 330px)",
            height: "min(112vw, 452px)",
            transformStyle: "preserve-3d",
            transform: opened
              ? "scale(2.6) translateX(26%) translateZ(120px)"
              : `rotateX(${-tilt.y * 5}deg) rotateY(${tilt.x * 7}deg)`,
            opacity: opened ? 0 : 1,
          }}
        >
          {/* pages */}
          <div className="absolute inset-0 rounded-r-xl bg-gradient-to-br from-ivory to-cream shadow-[inset_-10px_0_24px_rgba(0,0,0,0.08)]">
            <div className="pattern-stars absolute inset-3 rounded-lg opacity-40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
              <p className="font-display text-sm italic text-wine-500">Qubool Hai</p>
              <p className="font-display text-2xl text-gilt">{GROOM.name.split(" ")[0]}</p>
              <p className="font-display text-lg text-wine-300">&amp;</p>
              <p className="font-display text-2xl text-gilt">{BRIDE.name}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-wine-500/70">
                06 · 01 · 2027
              </p>
            </div>
          </div>

          {/* cover */}
          <button
            type="button"
            onClick={open}
            aria-label="Open the wedding invitation"
            className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center rounded-[6px_14px_14px_6px] border-[5px] border-gold-500 transition-transform duration-[1500ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              transform: opened ? "rotateY(-158deg)" : "rotateY(0deg)",
              background:
                "linear-gradient(145deg, #6b2030 0%, #6e1f2f 38%, #4a1520 100%)",
              boxShadow:
                "0 30px 60px rgba(0,0,0,0.45), inset 0 0 60px rgba(0,0,0,0.35), 0 0 0 2px rgba(201,168,108,0.28)",
            }}
          >
            <span className="pattern-islamic pointer-events-none absolute inset-2 rounded-[4px_10px_10px_4px] opacity-25" />
            <span className="pointer-events-none absolute inset-[14px] rounded-[3px_9px_9px_3px] border border-gold-500/55" />

            {/* crescent + progress ring */}
            <span className="relative mb-5 grid size-[86px] place-items-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(201,168,108,0.22)" strokeWidth="3" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#e8d5a3"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 45}
                  strokeDashoffset={2 * Math.PI * 45 * (1 - progress)}
                  style={{ transition: "stroke-dashoffset 0.5s ease" }}
                />
              </svg>
              {!ready && (
                <span
                  className="anim-spin absolute inset-[9px] rounded-full border-2 border-gold-500/25 border-t-gold-400"
                  aria-hidden
                />
              )}
              <svg viewBox="0 0 24 24" className="size-9 text-gold-400 drop-shadow-[0_0_10px_rgba(201,168,108,0.5)]" fill="currentColor">
                <path d="M15.6 2.6a9.6 9.6 0 1 0 5.8 15.3 7.6 7.6 0 0 1-5.8-15.3Z" />
                <path d="m18.4 3.2.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
              </svg>
            </span>

            <span className="relative px-6 text-center">
              <span className="block text-[9px] uppercase tracking-[0.42em] text-gold-300/75">
                Wedding Invitation
              </span>
              <span className="mt-2 block font-display text-[1.45rem] leading-tight text-gold-200 [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
                Suhel Khan
                <span className="mx-1.5 text-gold-500">&amp;</span>
                Noshin Bano
              </span>
              <span className="mt-3 block h-px w-full bg-gradient-to-r from-transparent via-gold-500/70 to-transparent" />
              <span className="mt-3 block text-[10px] uppercase tracking-[0.3em] text-gold-300/80">
              06 January 2027 · dabok
              </span>
            </span>

            <span
              className={`absolute bottom-[9%] flex flex-col items-center gap-1 transition-all duration-700 ${
                ready ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
            >
              <span className="rounded-full border border-gold-500/45 bg-wine-900/50 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-gold-300">
                Tap to open
              </span>
              <span className="anim-bounce-soft text-gold-400">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="m6 9.5 6 6 6-6" />
                </svg>
              </span>
            </span>
          </button>

          {/* spine */}
          <span
            className="absolute -left-2 top-0 bottom-0 w-4 rounded-l bg-gradient-to-r from-wine-900 to-wine-700"
            style={{ transform: "rotateY(-90deg) translateX(-8px)", transformOrigin: "right" }}
            aria-hidden
          />
        </div>
      </div>

      {/* loading label */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-10 flex flex-col items-center gap-2 transition-opacity duration-500 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="h-[3px] w-40 overflow-hidden rounded-full bg-gold-500/25">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-600 via-gold-300 to-gold-500 transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold-300/80">
          Preparing your invitation · {pct}%
        </p>
      </div>
    </div>
  );
}
