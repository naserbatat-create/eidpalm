"use client";

import { useEffect, useRef, useState } from "react";
import WordsStrip from "./WordsStrip";

export default function HeaderTeaser() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduce(mq.matches);
    set(); mq.addEventListener?.("change", set);
    return () => mq.removeEventListener?.("change", set);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduce) { v.pause(); v.currentTime = 0; }
    else { v.play().catch(() => void 0); }
  }, [reduce]);

  return (
    <section aria-label="Hero teaser" className="relative isolate">
      <div className="relative h-[55vh] sm:h-[62vh] lg:h-[70vh] overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src="/media/header-teaser.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster=""
        />
        {/* soft vignette for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/35 pointer-events-none" />

        {/* Headline */}
        <div className="absolute inset-0 grid place-items-center px-4">
          <h1 className="text-center text-[--foreground] text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight drop-shadow-[0_1px_10px_rgba(0,0,0,.35)]">
            Unforgettable Moments &amp; More
          </h1>
        </div>

        {/* Words strip on the bottom */}
        <WordsStrip />
      </div>
    </section>
  );
}
