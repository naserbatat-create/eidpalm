// Server component OK
type Item = {
  title: string;
  description: string;
};

const baseItems: Item[] = [
  { title: "Elegant silhouette", description: "Timeless bottle-palm form with calligraphy-inspired apertures." },
  { title: "Safe materials", description: "Child-friendly finishes and diffused LEDs." },
  { title: "Warm illumination", description: "Elegant by day, radiant by night." },
  { title: "Zeena ornaments", description: "Hundreds of interchangeable designs." },
  { title: "App learning", description: "Scan Zeena to unlock stories and activities." },
  { title: "Modular build", description: "Easy assembly, sturdy design." },
  { title: "B2C & B2B", description: "Standard home size; custom installs for venues." },
  { title: "Sustainable options", description: "Designed for longevity and reuse." },
  // keep more items here if you expand later
];

export default function FeatureMosaic({ count = 8, items = baseItems }: { count?: number; items?: Item[] }) {
  const list = items.slice(0, Math.min(count, items.length));
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((it, i) => (
        <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-[--gold]/60 transition">
          <div className="text-sm font-semibold">{it.title}</div>
          <p className="mt-1 text-sm text-white/70">{it.description}</p>
        </div>
      ))}
    </div>
  );
}
