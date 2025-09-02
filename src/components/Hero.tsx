import WordsStrip from "./WordsStrip";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate min-h-[72svh] lg:min-h-[88svh] overflow-hidden"
    >
      {/* Background video */}
<video
  className="hero-video absolute inset-0 h-full w-full object-cover"
  src="/media/header-teaser.mp4"
  autoPlay
  muted
  loop
  playsInline
  preload="metadata"
  aria-hidden="true"
  poster="/media/header-teaser-fallback.jpg"
/>

      {/* Fallback image when reduced motion is on */}
      <img
        className="hero-fallback hidden absolute inset-0 h-full w-full object-cover"
        src="/media/header-teaser-fallback.jpg"
        alt=""
      />

      {/* Subtle dark overlay for readability */}
      <div className="absolute inset-0 bg-[var(--panel)]/35" />

      {/* Headline only (no subtitle or buttons) */}
<h1 className="max-w-4xl font-semibold tracking-tight text-[var(--foreground)] text-4xl md:text-6xl">
  Unforgettable Moments &amp; More
</h1>
      </div>

import WordsStrip from "./WordsStrip";
      <WordsStrip />
    </section>
  );
}
