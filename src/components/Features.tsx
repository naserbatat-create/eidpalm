import React from "react";

type Item = { title: string; icon: React.ReactNode };

const items: Item[] = [
  { title: "Tool-free assembly", icon: <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M10 3h4v4h4v4h-4v4h-4v-4H6V7h4z"/></svg> },
  { title: "Low-heat LEDs", icon: <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M12 2a7 7 0 0 1 7 7c0 2.8-1.6 4.6-3 6v3H8v-3c-1.4-1.4-3-3.2-3-6a7 7 0 0 1 7-7zm-2 17h4v1h-4z"/></svg> },
  { title: "Remote + app control", icon: <svg viewBox="0 0 24 24" className="h-6 w-6"><rect x="6" y="2" width="8" height="20" rx="2" fill="currentColor"/><circle cx="10" cy="6" r="1.2" fill="#01241B"/><rect x="16" y="6" width="5" height="12" rx="1.2" fill="currentColor"/></svg> },
  { title: "Interchangeable Zeena", icon: <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M7 8l5-5 5 5h-3v4H10V8H7zm10 8l-5 5-5-5h3v-4h4v4h3z"/></svg> },
  { title: "Reusable", icon: <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M7 7h7V4l5 5-5 5v-3H7V7zm10 10H10v3l-5-5 5-5v3h7v4z"/></svg> },
  { title: "Child-safe edges", icon: <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M12 2l7 3v6c0 5-3.1 8.7-7 9-3.9-.3-7-4-7-9V5l7-3z"/></svg> },
  { title: "Global-ready", icon: <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 17.9A8 8 0 0 1 4.1 13H11v6.9zm0-8.9H4.1A8 8 0 0 1 11 4.1V11zm2-6.9A8 8 0 0 1 19.9 11H13V4.1zm0 8.9h6.9A8 8 0 0 1 13 19.9V13z"/></svg> },
  { title: "Sustainable", icon: <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M20 4c-6 0-12 4-12 10 0 2.6 1.4 4 4 4 6 0 8-8 8-14zM6 20c3 0 5-1.5 6-4H9c-2 0-3 1-3 4z"/></svg> },
];

export default function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <h3 className="text-xl font-bold">Features</h3>
      <p className="text-white/80 mt-2 mb-6 max-w-3xl">
        Everything we do ensures your celebration is meaningful, joyful, and effortlessly. in a style modern that speaks you.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((it, i) => (
          <div key={i} className="group rounded-2xl bg-[#0B3127] ring-1 ring-white/10 p-5 flex items-start gap-3 text-[#F6FBF9] transition hover:bg-[#EABE4C] hover:text-[#0B3127] lift">
            <div className="text-[#EABE4C] group-hover:text-[#0B3127]">{it.icon}</div>
            <div className="font-semibold">{it.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
