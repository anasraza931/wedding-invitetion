import type { ReactNode } from "react";
import { FiligreeDivider } from "./Icons";
import Reveal from "./Reveal";

export function Section({
  id,
  children,
  className = "",
  tone = "ivory",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  tone?: "ivory" | "blush" | "wine" | "cream";
}) {
  const tones: Record<string, string> = {
    ivory: "bg-ivory text-ink",
    blush: "bg-gradient-to-b from-ivory via-wine-50 to-ivory text-ink",
    cream: "bg-gradient-to-b from-ivory via-cream to-ivory text-ink",
    wine: "bg-gradient-to-b from-wine-800 via-wine-700 to-wine-900 text-gold-100",
  };

  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden px-5 py-16 sm:px-8 sm:py-24 ${tones[tone]} ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`mb-10 flex flex-col items-center gap-3 sm:mb-14 ${
        align === "left" ? "items-start text-left" : "text-center"
      }`}
    >
      {eyebrow && (
        <Reveal>
          <p
            className={`text-[10px] font-medium uppercase tracking-[0.4em] ${
              dark ? "text-gold-400/80" : "text-wine-500/70"
            }`}
          >
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={90}>
        <h2
          className={`font-display text-[1.9rem] leading-tight sm:text-[2.6rem] ${
            dark ? "text-gilt-dark" : "text-gilt"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={160} className="w-full max-w-xs">
        <FiligreeDivider className="mx-auto h-6 w-56" />
      </Reveal>
      {subtitle && (
        <Reveal delay={220}>
          <p
            className={`max-w-md text-[13px] leading-relaxed ${
              dark ? "text-gold-100/70" : "text-wine-800/60"
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
