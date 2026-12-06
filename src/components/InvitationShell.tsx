"use client";

import { useEffect, useState } from "react";
import Closing from "./Closing";
import Festivities from "./Festivities";
import HeroArch from "./HeroArch";
import Intro from "./Intro";
import MusicButton from "./MusicButton";
import NavRail from "./NavRail";

import PetalField from "./PetalField";
import Reception from "./Reception";
import SaveTheDate from "./SaveTheDate";
import Venue from "./Venue";

import { ToastProvider } from "./Toast";
import { IMG } from "@/lib/wedding";

const PRELOAD = [
  IMG.heroPalace,
  IMG.muslimCouple,
  IMG.mehndi,
  IMG.haldi,
  IMG.mehfil,
  IMG.baraatNight,
  IMG.nikah,
  IMG.reception,
  IMG.mehndiHands,
  IMG.nikahMosque,
  IMG.rings,
  IMG.floralCouple,
  IMG.lantern,
  IMG.chandelier,
];

export default function InvitationShell() {
  const [progress, setProgress] = useState(0.08);
  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    let loaded = 0;
    let cancelled = false;
    let finished = false;
    const total = PRELOAD.length + 1;

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(1);
      setReady(true);
    };

    const tick = () => {
      if (cancelled) return;
      const p = Math.min(1, loaded / total);
      setProgress(p);
      if (p >= 1) finish();
    };

    PRELOAD.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        loaded += 1;
        tick();
      };
      img.onerror = () => {
        loaded += 1;
        tick();
      };
      img.decoding = "async";
      img.src = src;
    });

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready
        .then(() => {
          loaded += 1;
          tick();
        })
        .catch(() => {
          loaded += 1;
          tick();
        });
    } else {
      window.setTimeout(() => {
        loaded += 1;
        tick();
      }, 700);
    }

    // Never leave a guest stuck on the cover.
    const safety = window.setTimeout(() => {
      if (!cancelled) finish();
    }, 9000);

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, []);

  // Lock scrolling behind the invitation cover.
  useEffect(() => {
    if (!opened) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
      return () => {
        document.body.style.overflow = prev;
      };
    }
    document.body.style.overflow = "";
  }, [opened]);

  return (
    <ToastProvider>
      <div className="relative min-h-dvh w-full">
        <Intro
          ready={ready}
          progress={progress}
          onOpen={() => setOpened(true)}
        />

        <PetalField active={opened} />
        <NavRail active={opened} />
        {opened && <MusicButton />}

        <main
          className={`transition-opacity duration-1000 ${
            opened ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={!opened}
        >
          <HeroArch active={opened} />
          <SaveTheDate />
          <Festivities />
          
          
          <Reception />
          <Venue />
          
          
          <Closing />
        </main>
      </div>
    </ToastProvider>
  );
}
