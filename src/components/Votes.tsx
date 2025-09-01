"use client";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

type CardProps = { id: string };

function VoteCard({ id }: CardProps) {
  const [count, setCount] = useState<number>(0);
  const [pressed, setPressed] = useState<boolean>(false);

  // Load/save per-card count in localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`votes:${id}`);
    if (saved) setCount(Number(saved));
  }, [id]);

  useEffect(() => {
    localStorage.setItem(`votes:${id}`, String(count));
  }, [id, count]);

  return (
    <div className="rounded-2xl ring-1 ring-white/10 bg-white/[0.04] p-6 min-h-56 grid place-items-center">
      <button
        aria-label="Vote"
        aria-pressed={pressed}
        onClick={() => { setCount((c) => c + 1); setPressed(true); setTimeout(()=>setPressed(false), 180); }}
        className="grid place-items-center gap-2"
      >
        <span className={`rounded-full p-4 ring-1 transition-transform ${pressed ? "scale-95" : "scale-100"} ring-white/10 bg-white/5 hover:bg-white/10`}>
          <Heart className={`size-7 ${pressed ? "fill-[--color-gold] text-[--color-gold]" : "text-[--color-gold]"}`} />
        </span>
        <span className="text-3xl tabular-nums">{count}</span>
      </button>
    </div>
  );
}

export default function Votes() {
  return (
    <section id="votes" className="relative py-16 md:py-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">Vote your favorite design</h2>
        <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <VoteCard id="classic" />
          <VoteCard id="calligraphy" />
          <VoteCard id="app" />
          <VoteCard id="family" />
        </div>
      </div>
    </section>
  );
}
