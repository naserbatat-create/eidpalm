const words = [
  "TRADITIONAL","PERSONALIZED","AMBIENT","PRIDE","INTERCHANGEABLE",
  "LEGACY","FUN","SUSTAINABLE","CELEBRATE","HERITAGE"
];

export default function WordsStrip() {
  return (
    <div className="pointer-events-auto absolute inset-x-0 bottom-0 bg-[var(--surface)]/90 backdrop-blur border-t border-[var(--gold)]/30">
      <div className="mx-auto max-w-7xl overflow-x-auto">
        <ul className="flex gap-8 px-6 py-3 text-sm tracking-widest text-[var(--foreground)]/90">
          {words.map((w) => (
            <li key={w} className="whitespace-nowrap">{w}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
