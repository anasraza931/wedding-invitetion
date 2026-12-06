"use client";

import { useCallback, useEffect, useState } from "react";
import { heartPop } from "@/lib/celebrate";
import { HeartIcon, SendIcon, SparkIcon } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { useToast } from "./Toast";

type WishRow = {
  id: string;
  name: string;
  relation: string | null;
  message: string;
  likes: number;
  createdAt: string;
};

const AVATAR_TONES = [
  ["#6e1f2f", "#e8d5a3"],
  ["#4f7a52", "#dcead4"],
  ["#8a6a20", "#f3e6c1"],
  ["#7b4a8c", "#e8dcf0"],
  ["#c41e3a", "#f8d9de"],
  ["#a8853f", "#f6ecd6"],
];

function relativeTime(iso: string) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const mins = Math.round((Date.now() - then) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function Wishes() {
  const [rows, setRows] = useState<WishRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const toast = useToast();

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/wishes", { cache: "no-store" });
      if (!res.ok) throw new Error("bad response");
      const data = (await res.json()) as { wishes?: WishRow[] };
      setRows(data.wishes ?? []);
    } catch {
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the wishes wall is fetched from the API on mount
    void load();
  }, [load]);

  async function like(row: WishRow, e: React.MouseEvent) {
    if (liked[row.id]) {
      toast.show("You already blessed this wish", "info");
      return;
    }
    heartPop(e.clientX, e.clientY);
    setLiked((p) => ({ ...p, [row.id]: true }));
    setRows((prev) => prev.map((w) => (w.id === row.id ? { ...w, likes: w.likes + 1 } : w)));
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like", id: row.id }),
      });
      const data = (await res.json()) as { ok: boolean; wish?: { likes: number } };
      if (data.ok && data.wish) {
        const serverLikes = data.wish.likes;
        setRows((prev) => prev.map((w) => (w.id === row.id ? { ...w, likes: serverLikes } : w)));
      }
    } catch {
      /* keep optimistic value */
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 4) {
      toast.show("Please add your name and a short blessing", "error");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, relation, message }),
      });
      const data = (await res.json()) as { ok: boolean; wish?: WishRow; error?: string };
      if (!res.ok || !data.ok || !data.wish) throw new Error(data.error ?? "failed");
      setRows((prev) => [data.wish as WishRow, ...prev]);
      setName("");
      setRelation("");
      setMessage("");
      toast.show("Your dua has been added to the wall ✨");
    } catch (err) {
      toast.show(err instanceof Error ? err.message : "Could not post your wish", "error");
    } finally {
      setSending(false);
    }
  }

  return (
    <Section id="wishes" tone="cream">
      <SectionHeading
        eyebrow="Leave a dua"
        title="Wishes Wall"
        subtitle="Blessings from family and friends — written straight into the invitation."
      />

      {/* composer */}
      <Reveal className="mx-auto mb-10 w-full max-w-xl">
        <form
          onSubmit={submit}
          className="rounded-[22px] border border-gold-500/60 bg-white/85 p-4 shadow-card backdrop-blur sm:p-5"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name *"
              maxLength={120}
              className="w-full rounded-xl border border-wine-600/20 bg-ivory/70 px-3.5 py-2.5 text-[13px] outline-none transition-colors placeholder:text-wine-800/35 focus:border-gold-500 focus:bg-white"
            />
            <input
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              placeholder="Relation (optional)"
              maxLength={60}
              className="w-full rounded-xl border border-wine-600/20 bg-ivory/70 px-3.5 py-2.5 text-[13px] outline-none transition-colors placeholder:text-wine-800/35 focus:border-gold-500 focus:bg-white"
            />
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            maxLength={400}
            placeholder="Write a blessing, a memory, or a piece of advice for the couple…"
            className="mt-3 w-full resize-none rounded-xl border border-wine-600/20 bg-ivory/70 px-3.5 py-2.5 text-[13px] outline-none transition-colors placeholder:text-wine-800/35 focus:border-gold-500 focus:bg-white"
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-[10.5px] text-wine-800/45">{message.length}/400</p>
            <button
              type="submit"
              disabled={sending}
              className="shimmer relative flex items-center gap-2 overflow-hidden rounded-full bg-wine-600 px-5 py-2.5 text-[12.5px] font-medium text-gold-200 transition-colors hover:bg-wine-700 active:scale-[0.97] disabled:opacity-60"
            >
              <SendIcon className="size-4" />
              {sending ? "Posting…" : "Post blessing"}
            </button>
          </div>
        </form>
      </Reveal>

      {/* wall */}
      <div className="mx-auto w-full max-w-5xl">
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-[20px] border border-gold-500/30 bg-white/60"
              />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <p className="rounded-[20px] border border-dashed border-gold-500/50 bg-white/60 px-6 py-10 text-center text-[13px] text-wine-800/60">
            No wishes yet — be the first to bless the couple.
          </p>
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {rows.map((w, i) => {
              const [bg, fg] = AVATAR_TONES[i % AVATAR_TONES.length];
              return (
                <Reveal key={w.id} delay={Math.min(i, 8) * 60} className="break-inside-avoid">
                  <article className="group relative overflow-hidden rounded-[20px] border border-gold-500/45 bg-gradient-to-b from-white to-ivory p-4 shadow-[0_12px_30px_-22px_rgba(110,31,47,0.7)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500 hover:shadow-card">
                    <span className="pattern-stars pointer-events-none absolute -right-4 -top-4 size-20 opacity-25" />
                    <header className="relative flex items-center gap-3">
                      <span
                        className="grid size-10 shrink-0 place-items-center rounded-full border border-gold-500/50 font-display text-[15px]"
                        style={{ background: bg, color: fg }}
                      >
                        {w.name.trim().charAt(0).toUpperCase() || "♥"}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-display text-[14.5px] text-wine-600">
                          {w.name}
                        </span>
                        <span className="block truncate text-[10.5px] uppercase tracking-[0.14em] text-wine-800/45">
                          {w.relation || "Guest"} · {relativeTime(w.createdAt)}
                        </span>
                      </span>
                    </header>
                    <p className="relative mt-3 whitespace-pre-line text-[12.8px] leading-relaxed text-wine-900/80">
                      {w.message}
                    </p>
                    <footer className="relative mt-4 flex items-center justify-between">
                      <SparkIcon className="size-3.5 text-gold-500/70" />
                      <button
                        type="button"
                        onClick={(e) => void like(w, e)}
                        aria-label={`Bless this wish from ${w.name}`}
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] transition-all active:scale-90 ${
                          liked[w.id]
                            ? "border-wine-500/50 bg-wine-600 text-gold-200"
                            : "border-wine-600/20 bg-white text-wine-600 hover:border-wine-500/60 hover:bg-wine-50"
                        }`}
                      >
                        <HeartIcon className="size-3.5" />
                        <span className="tabular-nums">{w.likes}</span>
                      </button>
                    </footer>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
}
