"use client";
import React from "react";

type Props = {
  src: string;
  poster: string;
  title: string;
  caption: string;
};

export default function VideoCard({ src, poster, title, caption }: Props) {
  const ref = React.useRef<HTMLVideoElement | null>(null);

  const play = () => { ref.current?.play().catch(()=>{}); };
  const pause = () => { ref.current?.pause(); };

  return (
    <figure className="lift rounded-xl overflow-hidden bg-black/20 border border-white/10">
      <video
        ref={ref}
        className="w-full aspect-video object-cover"
        src={src}
        poster={poster}
        muted playsInline loop preload="metadata"
        onMouseEnter={play}
        onMouseLeave={pause}
        controls={false}
      />
      <figcaption className="p-4">
        <h4 className="text-base font-semibold">{title}</h4>
        <p className="text-sm text-white/80 mt-1 leading-relaxed">{caption}</p>
      </figcaption>
    </figure>
  );
}
