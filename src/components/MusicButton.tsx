
"use client";

import { useCallback, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./Icons";
import { useToast } from "./Toast";

export default function MusicButton() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const toast = useToast();

  const toggle = useCallback(async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      audio.volume = 0.45;
      await audio.play();
      toast.show("Our song is playing 🎶", "info");
    } catch (error) {
      console.error("Music playback failed:", error);
      setPlaying(false);
      toast.show("Unable to play music. Please try again.", "info");
    }
  }, [toast]);

  return (
    <>
      {/* Background Wedding Music */}
      <audio
        ref={audioRef}
  src="/music/atlasaudio-wedding-636767.mp3"        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          console.error("Wedding music file could not be loaded.");
        }}
      />

      {/* Music Control Button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause our song" : "Play our song"}
        title="Our song"
        className={`group fixed bottom-5 right-4 z-[90] grid size-12 place-items-center rounded-full border-2 border-gold-500 text-gold-200 shadow-luxe transition-transform duration-200 active:scale-90 sm:bottom-7 sm:right-6 sm:size-14 ${
          playing ? "bg-wine-800" : "bg-wine-600"
        }`}
      >
        {playing && (
          <span
            className="pulse-ring absolute inset-0 rounded-full"
            aria-hidden="true"
          />
        )}

        <span className="relative">
          {playing ? (
            <PauseIcon className="size-[18px]" />
          ) : (
            <PlayIcon className="size-[18px] translate-x-[1px]" />
          )}
        </span>

        {playing && (
          <span
            className="absolute -bottom-1 flex items-end gap-[2px]"
            aria-hidden="true"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-[2px] rounded-full bg-gold-400"
                style={{
                  height: `${6 + i * 2}px`,
                  animation: `floaty ${0.6 + i * 0.22}s ease-in-out ${
                    i * 0.1
                  }s infinite`,
                }}
              />
            ))}
          </span>
        )}
      </button>
    </>
  );
}
