"use client";
import React, { useState } from "react";

type Card = { src: string; likes: number };

const initial: Card[] = [
  { src: "/Votes/vote_1.jpg", likes: 0 },
  { src: "/Votes/vote_2.jpg", likes: 0 },
  { src: "/Votes/vote_3.jpg", likes: 0 },
  { src: "/Votes/vote_4.jpg", likes: 0 },
];

export default function Votes() {
  const [cards, setCards] = useState<Card[]>(initial);

  const like = (i: number) =>
    setCards(prev => prev.map((c, idx) => (idx === i ? { ...c, likes: c.likes + 1 } : c)));

  return (
    <section id="votes" className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <h3 className="text-xl font-bold mb-3">Vote your favorite design</h3>
      <p className="text-white/80 mb-6 max-w-3xl">
        Be part of shaping tomorrow’s festive trends—you inspire us, and we aim to inspire you.
        Cast your vote and help decide which designs become ICONIC.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <button
            key={i}
            onClick={() => like(i)}
            className="relative overflow-hidden rounded-2xl border border-white/10 gold-ring lift text-left"
            aria-label={`Like design ${i + 1}`}
          >
            <img src={c.src} alt={`Design ${i + 1}`} className="w-full h-[320px] md:h-[360px] object-cover" loading="lazy" />
            <div className="absolute top-2 right-2 bg-black/55 px-2.5 py-1.5 rounded-full text-sm flex items-center gap-1">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#EABE4C">
                <path d="M12 21s-7.3-4.3-9.3-8.3C1.5 9.5 3.4 6.5 6.3 6.1c1.8-.2 3.3.7 4 2 .7-1.3 2.2-2.2 4-2 2.9.4 4.8 3.4 3.6 6.6C19.3 16.7 12 21 12 21z"/>
              </svg>
              <span>{c.likes}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
