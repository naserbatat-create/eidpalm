"use client";
import React from "react";

const DEFAULT = [
  "Traditional","Personalized","Ambient","Pride","Interchangeable","Legacy","Fun",
  "Sustainable","Celebrate","Heritage","Modern","Togetherness","Elegant","Interactive",
  "Joyful","Community","Modular","Colorful","Secure"
];

export default function Marquee({ items = DEFAULT }: { items?: string[] }) {
  const row = [...items, ...items]; // repeat for seamless loop
  return (
    <div className="marquee-wrap py-3 text-xs md:text-sm tracking-wider">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i} className="marquee-item">
            {t}
            <span className="marquee-sep">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
