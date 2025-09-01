"use client";

import { useState } from "react";
import clsx from "clsx";

type Card = {
  id: string;
  title: string;
  img: string;
  votes: number;
  liked?: boolean;
};

const PLACEHOLDER = "/placeholder.svg";
const initial = [
  { id: "z-1", title: "Crescent & Stars",  img: PLACEHOLDER, votes: 128 },
  { id: "z-2", title: "Masjid Silhouette", img: PLACEHOLDER, votes: 94  },
  { id: "z-3", title: "Date Palm",         img: PLACEHOLDER, votes: 171 },
  { id: "z-4", title: "Geometric Noor",    img: PLACEHOLDER, votes: 63  },
  { id: "z-5", title: "Lantern Glow",      img: PLACEHOLDER, votes: 87  },
  { id: "z-6", title: "Calligraphy Al-Eid",img: PLACEHOLDER, votes: 146 },
];

export default function DesignVotes() {
  const [cards, setCards] = useState<Card[]>(initial);

  const toggleLike = (id: string) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, liked: !c.liked, votes: c.votes + (c.liked ? -1 : 1) } : c
      )
    );
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <article key={card.id} className="group rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
          {/* Taller image area */}
          <div className="relative h-80 w-full overflow-hidden bg-black">
            <img
              src={card.img}
              alt={card.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              draggable={false}
            />
            {/* Keep heart */}
            <button
              onClick={() => toggleLike(card.id)}
              aria-label={card.liked ? "Unvote" : "Vote"}
              className={clsx(
                "absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1.5 text-sm backdrop-blur",
                "border ring-1",
                card.liked ? "text-[--gold] border-[--gold]/50 ring-[--gold]/30" : "text-white/90 border-white/20 ring-white/10 hover:text-[--gold]"
              )}
            >
              <Heart filled={!!card.liked} />
              <span className="tabular-nums">{card.votes}</span>
            </button>
          </div>
          {/* Title under image; chips removed */}
          <div className="p-4">
            <h4 className="text-sm font-semibold">{card.title}</h4>
          </div>
        </article>
      ))}
    </div>
  );
}

function Heart({ filled }: { filled: boolean }) {
  return filled ? (
    <svg width="16" height="16" viewBox="0 0 24 24" className="-mt-0.5"><path d="M12 21s-7.5-4.35-9.2-9.1C1.7 8.6 3.8 6 6.6 6c1.9 0 3 1 3.4 1.6.4-.6 1.5-1.6 3.4-1.6 2.8 0 4.9 2.6 3.8 5.9C19.5 16.65 12 21 12 21z" fill="currentColor"/></svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" className="-mt-0.5"><path d="M12.76 6.64c2.14-2.14 5.61-1.74 7.38.86 1.33 1.9 1.04 4.33-.34 6.16-1.55 2.05-4.13 4.08-6.56 5.7-.47.31-1.09.31-1.56 0-2.43-1.62-5.01-3.65-6.56-5.7C3.74 11.83 3.45 9.4 4.78 7.5c1.77-2.6 5.24-3 7.38-.86l.34.34.26-.34Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
  );
}
