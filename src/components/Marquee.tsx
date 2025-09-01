const WORDS = [
  "Eid","Palm","Heritage","Innovation","Calligraphy","Light","Learning","Family","Gathering","Joy",
  "Culture","Design","Craft","Glow","Stories","Play","Tradition","Modern","Elegant","Timeless"
];

function Track({ offsetKey }:{ offsetKey: string }) {
  return (
    <div className="marquee flex items-center gap-8 whitespace-nowrap will-change-transform">
      {[...WORDS, ...WORDS].map((w, i) => (
        <span
          key={`${offsetKey}-${i}-${w}`}
          className="cursor-default text-lg md:text-xl opacity-90 transition-colors hover:text-emerald"
        >
          {w}
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section id="marquee" className="border-y border-white/10 bg-panel py-6">
      <div className="overflow-hidden">
        <Track offsetKey="a" />
      </div>
    </section>
  );
}
