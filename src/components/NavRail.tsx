"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { id: "home", label: "Invitation" },
  { id: "save-the-date", label: "Save the date" },
  { id: "festivities", label: "Festivities" },
  { id: "story", label: "Our story" },
  { id: "gallery", label: "Gallery" },
  { id: "reception", label: "Walima" },
  { id: "venue", label: "Venue" },
  { id: "rsvp", label: "RSVP" },
  { id: "wishes", label: "Wishes" },
  { id: "closing", label: "Dua" },
];

export default function NavRail({ active: enabled }: { active: boolean }) {
  const [current, setCurrent] = useState("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setCurrent(visible.target.id);
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-15% 0px -35% 0px" },
    );

    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [enabled]);

  const visible = enabled && progress > 0.005;

  return (
    <>
      {/* top progress bar */}
      <div
        className={`fixed inset-x-0 top-0 z-[85] h-[3px] transition-opacity duration-500 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden
      >
        <div
          className="h-full bg-gradient-to-r from-gold-600 via-gold-300 to-wine-600"
          style={{ width: `${progress * 100}%`, transition: "width 0.12s linear" }}
        />
      </div>

      {/* side rail */}
      <nav
        aria-label="Invitation sections"
        className={`fixed left-3 top-1/2 z-[85] hidden -translate-y-1/2 flex-col gap-3 transition-all duration-700 lg:flex ${
          enabled ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
        }`}
      >
        {LINKS.map((l) => {
          const on = current === l.id;
          return (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-label={l.label}
              aria-current={on ? "true" : undefined}
              className="group relative flex items-center"
            >
              <span
                className={`block rounded-full border transition-all duration-300 ${
                  on
                    ? "size-3 border-gold-500 bg-wine-600 shadow-[0_0_0_3px_rgba(201,168,108,0.28)]"
                    : "size-2 border-wine-600/35 bg-wine-600/15 group-hover:border-gold-500 group-hover:bg-wine-600/40"
                }`}
              />
              <span
                className={`pointer-events-none absolute left-6 whitespace-nowrap rounded-full border border-gold-500/40 bg-ivory/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-wine-600 shadow-sm transition-all duration-200 ${
                  on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {l.label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
