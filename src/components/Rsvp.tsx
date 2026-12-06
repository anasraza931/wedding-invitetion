"use client";

import { useCallback, useEffect, useState } from "react";
import { confettiBurst } from "@/lib/celebrate";
import { FESTIVITIES } from "@/lib/wedding";
import { CheckIcon, CloseIcon, SendIcon, UsersIcon } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { useToast } from "./Toast";

type Stats = { attending: number; guests: number };

export default function Rsvp() {
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<boolean | null>(null);
  const [guests, setGuests] = useState(2);
  const [events, setEvents] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<Stats>({ attending: 0, guests: 0 });

  const loadStats = useCallback(async () => {
    try {
      const res = await fetch("/api/rsvp", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { stats?: Stats };
      if (data.stats) setStats(data.stats);
    } catch {
      /* offline is fine — the form still works */
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- guest tally is fetched from the API on mount
    void loadStats();
  }, [loadStats]);

  function toggleEvent(id: string) {
    setEvents((prev) => (prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]));
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (attending == null) {
      setError("Please tell us whether you can join us.");
      setStatus("error");
      return;
    }
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, relation, phone, attending, guests, events, message }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string; stats?: Stats };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Something went wrong");

      setStatus("done");
      if (data.stats) setStats(data.stats);
      else void loadStats();
      confettiBurst(undefined, undefined, attending ? 40 : 12);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not send your response.");
    }
  }

  return (
    <Section id="rsvp" tone="blush">
      <SectionHeading
        eyebrow="Kindly reply by 1 March 2027"
        title="Will you join us?"
        subtitle="Your reply helps our families plan the tables, the tents and the biryani."
      />

      <Reveal className="mx-auto mb-8 w-full max-w-md">
        <div className="flex items-stretch gap-3">
          <div className="flex-1 rounded-2xl border border-gold-500/45 bg-white/75 px-4 py-3 text-center">
            <UsersIcon className="mx-auto size-5 text-wine-500" />
            <p className="mt-1 font-display text-[1.5rem] leading-none text-gilt tabular-nums">
              {stats.attending}
            </p>
            <p className="mt-1 text-[9.5px] uppercase tracking-[0.2em] text-wine-500/65">
              Families saying yes
            </p>
          </div>
          <div className="flex-1 rounded-2xl border border-gold-500/45 bg-white/75 px-4 py-3 text-center">
            <SendIcon className="mx-auto size-5 text-wine-500" />
            <p className="mt-1 font-display text-[1.5rem] leading-none text-gilt tabular-nums">
              {stats.guests}
            </p>
            <p className="mt-1 text-[9.5px] uppercase tracking-[0.2em] text-wine-500/65">
              Guests expected
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal variant="scale" delay={80} className="mx-auto w-full max-w-lg">
        <form
          onSubmit={submit}
          className="relative overflow-hidden rounded-[24px] border-2 border-gold-500/70 bg-white/85 p-5 shadow-card backdrop-blur sm:p-7"
        >
          <span className="pattern-islamic pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />

          {status === "done" ? (
            <div className="relative py-6 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full border-2 border-gold-500 bg-wine-600 text-gold-200">
                <CheckIcon className="size-7" />
              </span>
              <p className="mt-4 font-display text-[1.4rem] text-wine-600">
                {attending ? "JazakAllah khair!" : "Thank you for letting us know"}
              </p>
              <p className="mx-auto mt-2 max-w-xs text-[12.5px] leading-relaxed text-wine-800/65">
                {attending
                  ? "Your reply is saved. We have marked your seat — see you in Udaipur, InshaAllah."
                  : "You will be missed. We will send you photographs and a box of mithai."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setName("");
                  setRelation("");
                  setPhone("");
                  setAttending(null);
                  setEvents([]);
                  setMessage("");
                }}
                className="mt-5 rounded-full border border-wine-600/25 px-5 py-2.5 text-[12px] font-medium text-wine-600 transition-colors hover:bg-wine-50"
              >
                Send another reply
              </button>
            </div>
          ) : (
            <div className="relative flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name *">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ayesha Siddiqui"
                    maxLength={120}
                    className="w-full rounded-xl border border-wine-600/20 bg-ivory/70 px-3.5 py-2.5 text-[13px] text-ink outline-none transition-colors placeholder:text-wine-800/35 focus:border-gold-500 focus:bg-white"
                  />
                </Field>
                <Field label="Relation / family">
                  <input
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    placeholder="e.g. Bride's cousin"
                    maxLength={60}
                    className="w-full rounded-xl border border-wine-600/20 bg-ivory/70 px-3.5 py-2.5 text-[13px] text-ink outline-none transition-colors placeholder:text-wine-800/35 focus:border-gold-500 focus:bg-white"
                  />
                </Field>
              </div>

              <Field label="Phone / WhatsApp (optional)">
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  inputMode="tel"
                  maxLength={40}
                  className="w-full rounded-xl border border-wine-600/20 bg-ivory/70 px-3.5 py-2.5 text-[13px] text-ink outline-none transition-colors placeholder:text-wine-800/35 focus:border-gold-500 focus:bg-white"
                />
              </Field>

              <Field label="Will you be attending? *">
                <div className="grid grid-cols-2 gap-2.5">
                  <ChoiceButton active={attending === true} onClick={() => setAttending(true)}>
                    <CheckIcon className="size-4" /> Joyfully accepts
                  </ChoiceButton>
                  <ChoiceButton active={attending === false} onClick={() => setAttending(false)}>
                    <CloseIcon className="size-4" /> Regretfully declines
                  </ChoiceButton>
                </div>
              </Field>

              {attending !== false && (
                <>
                  <Field label={`Guests in your party · ${guests}`}>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full accent-[#6e1f2f]"
                      aria-label="Number of guests"
                    />
                    <div className="mt-1 flex justify-between text-[9.5px] uppercase tracking-[0.16em] text-wine-500/50">
                      <span>1</span>
                      <span>8+</span>
                    </div>
                  </Field>

                  <Field label="Which festivities? (optional)">
                    <div className="flex flex-wrap gap-2">
                      {FESTIVITIES.map((f) => {
                        const on = events.includes(f.id);
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => toggleEvent(f.id)}
                            aria-pressed={on}
                            className={`rounded-full border px-3 py-1.5 text-[11px] transition-all active:scale-95 ${
                              on
                                ? "border-gold-500 bg-wine-600 text-gold-200 shadow-sm"
                                : "border-wine-600/20 bg-ivory/70 text-wine-600 hover:border-gold-500/70"
                            }`}
                          >
                            {f.icon} {f.name}
                          </button>
                        );
                      })}
                    </div>
                  </Field>
                </>
              )}

              <Field label="A note for the couple (optional)">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  maxLength={600}
                  placeholder="Dietary needs, arrival time, or just a dua…"
                  className="w-full resize-none rounded-xl border border-wine-600/20 bg-ivory/70 px-3.5 py-2.5 text-[13px] text-ink outline-none transition-colors placeholder:text-wine-800/35 focus:border-gold-500 focus:bg-white"
                />
              </Field>

              {error && (
                <p className="rounded-xl border border-wine-400/40 bg-wine-50 px-3.5 py-2.5 text-[12px] text-wine-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="shimmer relative mt-1 flex items-center justify-center gap-2 overflow-hidden rounded-full bg-wine-600 px-6 py-3.5 text-[13px] font-medium tracking-wide text-gold-200 shadow-card transition-all hover:bg-wine-700 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <SendIcon className="size-4" />
                {status === "sending" ? "Sending…" : "Send my reply"}
              </button>
              <p className="text-center text-[10.5px] text-wine-800/45">
                Replies are stored privately for the Khan &amp; family planning only.
              </p>
            </div>
          )}
        </form>
      </Reveal>
    </Section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-wine-500/70">
        {label}
      </span>
      {children}
    </label>
  );
}

function ChoiceButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-[12px] font-medium transition-all active:scale-[0.97] ${
        active
          ? "border-gold-500 bg-wine-600 text-gold-200 shadow-[0_8px_20px_-12px_rgba(110,31,47,0.9)]"
          : "border-wine-600/20 bg-ivory/70 text-wine-600 hover:border-gold-500/70"
      }`}
    >
      {children}
    </button>
  );
}
