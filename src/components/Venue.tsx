"use client";

import { useState } from "react";
import { confettiBurst } from "@/lib/celebrate";
import { MAP_EMBED, MAPS_DIRECTIONS, VENUE } from "@/lib/wedding";
import { CheckIcon, CompassIcon, CopyIcon, PinIcon } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { useToast } from "./Toast";

const TRAVEL = [
  {
    title: "By Air",
    detail: "Maharana Pratap Airport, Udaipur. Continue to the venue using Google Maps.",
  },
  {
    title: "By Rail",
    detail: "Udaipur City Railway Station. Use Google Maps for the onward journey.",
  },
  {
    title: "By Road",
    detail: "Navigate directly to our wedding residence in Dabok.",
  },
  {
    title: "Location",
    detail: "Dabok, Udaipur, Rajasthan, India.",
  },
];

function StylisedMap() {
  return (
    <svg viewBox="0 0 360 200" className="h-full w-full" role="img" aria-label="Illustrated map of the route to dabok, India">
      <rect width="360" height="200" fill="#dfe9d3" />
      <path d="M0 150 Q90 118 180 142 T360 122" stroke="#b6cda6" strokeWidth="52" fill="none" opacity="0.75" />
      <path d="M0 58 Q110 30 210 62 T360 40" stroke="#cddcc0" strokeWidth="34" fill="none" opacity="0.8" />
      {/* lake */}
      <ellipse cx="62" cy="118" rx="46" ry="26" fill="#bcd7e6" opacity="0.85" />
      <ellipse cx="62" cy="118" rx="46" ry="26" fill="none" stroke="#9cc0d6" strokeWidth="1.5" />
      {/* roads */}
      <path d="M20 186 L120 150 L200 158 L300 96 L344 70" stroke="#ffffff" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M20 186 L120 150 L200 158 L300 96 L344 70" stroke="#e6ddc9" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* route */}
      <path
        d="M20 186 L120 150 L200 158 L300 96"
        stroke="#6e1f2f"
        strokeWidth="3"
        strokeDasharray="9 7"
        fill="none"
        strokeLinecap="round"
        style={{ animation: "dashRoute 1.6s linear infinite" }}
      />
      {/* trees */}
      {[
        [150, 92],
        [176, 78],
        [236, 128],
        [262, 148],
        [96, 60],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="9" fill="#8fae7c" />
          <circle cx={cx - 4} cy={cy + 3} r="6" fill="#7c9c69" />
        </g>
      ))}
      {/* palace */}
      <g transform="translate(24,158)">
        <rect x="0" y="10" width="34" height="18" fill="#e4d3b8" stroke="#c9a86c" />
        <path d="M0 10 L17 -2 L34 10 Z" fill="#c9a86c" />
        <rect x="13" y="16" width="8" height="12" fill="#6e1f2f" />
      </g>
      {/* start marker */}
      <circle cx="20" cy="186" r="6" fill="#6e1f2f" stroke="#e8d5a3" strokeWidth="2" />
      {/* pin */}
      <g transform="translate(286,58)" style={{ animation: "floaty 3s ease-in-out infinite" }}>
        <path d="M14 0C6.3 0 0 6.3 0 14c0 10.5 14 24 14 24s14-13.5 14-24C28 6.3 21.7 0 14 0Z" fill="#6e1f2f" />
        <circle cx="14" cy="14" r="5.5" fill="#e8d5a3" />
      </g>
      <text x="300" y="52" textAnchor="middle" fontSize="10" fill="#4a1520" fontFamily="Montserrat, sans-serif" fontWeight="600">
        dabok
      </text>
    </svg>
  );
}

export default function Venue() {
  const [live, setLive] = useState(false);
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(VENUE.full);
      setCopied(true);
      confettiBurst(undefined, undefined, 14);
      toast.show("Address copied to clipboard");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.show("Could not copy — please select the text manually", "error");
    }
  }

  return (
       <Section id="venue" tone="ivory">
      <SectionHeading
        eyebrow="We look forward to welcoming you"
        title="Find Our Venue"
        subtitle="Your presence will make our celebration even more special."
      />

      <Reveal variant="scale" className="mx-auto w-full max-w-[420px]">
        <div className="overflow-hidden rounded-[24px] border-2 border-gold-500 bg-white shadow-card">
          <div className="relative h-[200px] w-full bg-[#dfe9d3]">
            {live ? (
              <iframe
                title={`Map of ${VENUE.name}`}
                src={MAP_EMBED}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <StylisedMap />
            )}

            <div className="absolute right-3 top-3 flex overflow-hidden rounded-full border border-gold-500/60 bg-ivory/95 text-[10px] uppercase tracking-[0.16em] shadow-sm">
              <button
                type="button"
                onClick={() => setLive(false)}
                className={`px-3 py-1.5 transition-colors ${
                  !live ? "bg-wine-600 text-gold-200" : "text-wine-600 hover:bg-wine-50"
                }`}
              >
                Illustration
              </button>
              <button
                type="button"
                onClick={() => setLive(true)}
                className={`px-3 py-1.5 transition-colors ${
                  live ? "bg-wine-600 text-gold-200" : "text-wine-600 hover:bg-wine-50"
                }`}
              >
                Live map
              </button>
            </div>
          </div>

          <div className="px-5 pb-5 pt-4 text-center">
            <p className="font-display text-[1.35rem] text-wine-600">{VENUE.name}</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-wine-800/60">
              {VENUE.line1} · {VENUE.line2}
              <br />
              {VENUE.city}
            </p>

            <div className="mt-4 flex gap-2.5">
              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="shimmer relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-wine-600 px-4 py-3 text-[12px] font-medium text-gold-200 transition-colors hover:bg-wine-700 active:scale-[0.97]"
              >
                <CompassIcon className="size-4" />
                Directions
              </a>
              <button
                type="button"
                onClick={copyAddress}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-wine-600/20 bg-white px-4 py-3 text-[12px] font-medium text-wine-600 transition-colors hover:bg-wine-50 active:scale-[0.97]"
              >
                {copied ? <CheckIcon className="size-4 text-gold-600" /> : <CopyIcon className="size-4" />}
                {copied ? "Copied!" : "Copy address"}
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={120} className="mx-auto mt-10 w-full max-w-2xl">
        <div className="grid gap-3 sm:grid-cols-2">
          {TRAVEL.map((t, i) => (
            <div
              key={t.title}
              className="group flex gap-3 rounded-2xl border border-gold-500/40 bg-white/70 px-4 py-3.5 transition-all hover:border-gold-500 hover:bg-white"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-gold-500/50 bg-wine-50 text-wine-600">
                <PinIcon className="size-4" />
              </span>
              <div>
                <p className="font-display text-[14px] text-wine-600">{t.title}</p>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-wine-800/60">{t.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
