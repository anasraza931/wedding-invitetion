"use client";

import { useEffect, useMemo, useState } from "react";

type TypewriterProps = {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
  start?: boolean;
};

export default function Typewriter({
  text,
  className = "",
  delay = 0,
  speed = 62,
  start = true,
}: TypewriterProps) {
  const letters = useMemo(() => Array.from(text), [text]);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!start) return;
    const id = window.setTimeout(() => setActive(true), delay);
    return () => window.clearTimeout(id);
  }, [start, delay]);

  return (
    <span className={`typewriter inline-block ${className}`} aria-label={text}>
      {letters.map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          aria-hidden
          style={{
            animationDelay: active ? `${i * speed}ms` : undefined,
            opacity: active ? undefined : 0,
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}
