"use client";
import { useRef } from "react";

type Props = {
  src: string;
  poster?: string;
  caption: string;
};

export default function VideoCard({ src, poster, caption }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <div className="group">
      <div
        className="relative overflow-hidden rounded-2xl ring-1 ring-white/10 bg-white/5 hover:bg-white/10 transition-colors"
        onMouseEnter={() => { const v = ref.current; if (v) { v.currentTime = 0; v.play(); } }}
        onMouseLeave={() => { const v = ref.current; if (v) { v.pause(); v.currentTime = 0; } }}
      >
        <video
          ref={ref}
          className="w-full h-full block"
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
      <p className="mt-3 text-sm opacity-90">{caption}</p>
    </div>
  );
}
