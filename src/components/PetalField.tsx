"use client";

import { useEffect } from "react";
import { petalRain } from "@/lib/celebrate";

/**
 * Soft, continuous petal ambience behind the whole invitation.
 * Renders nothing itself — petals are lightweight DOM nodes animated
 * with the Web Animations API so React never re-renders them.
 */
export default function PetalField({ active, interval = 14000 }: { active: boolean; interval?: number }) {
  useEffect(() => {
    if (!active) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    petalRain(5);
    const id = window.setInterval(() => petalRain(4), interval);
    return () => window.clearInterval(id);
  }, [active, interval]);

  return null;
}
