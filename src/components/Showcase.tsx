"use client";
import VideoCard from "@/components/VideoCard";

export default function Showcase() {
  return (
    <section id="showcase" className="relative py-16 md:py-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">Showcase</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          <VideoCard
            src="/legend-teaser.mp4"
            poster="/legend-teaser--fallback.jpg"
            caption="Legend Teaser — elegant glow and bottle-palm silhouette."
          />
          <VideoCard
            src="/teaser-v2.mp4"
            poster="/teaser--fallback.jpg"
            caption="PalmMena App — control lights and learn with Zeena."
          />
          <VideoCard
            src="/teaser-v2.mp4"
            poster="/teaser--fallback.jpg"
            caption="Sizes & Builds — modular parts assemble into one centerpiece."
          />
        </div>
      </div>
    </section>
  );
}
