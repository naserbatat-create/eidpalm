"use client";
import { Sparkles, ShieldCheck, Shapes, BookOpen } from "lucide-react";

const items = [
  {
    title: "Horizon Glow",
    desc: "Subtle emerald glow with a refined gold rim.",
    Icon: Sparkles,
  },
  {
    title: "Safe Materials",
    desc: "Kid-safe finishes and low-heat, efficient LEDs.",
    Icon: ShieldCheck,
  },
  {
    title: "Modular & Durable",
    desc: "Tool-free assembly with a sturdy, long-lasting build.",
    Icon: Shapes,
  },
  {
    title: "Learn with Zeena",
    desc: "Scan ornaments to unlock stories and culture.",
    Icon: BookOpen,
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-16 md:py-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">Features</h2>

        <div className="grid gap-6 md:gap-8 sm:grid-cols-2">
          {items.map(({ title, desc, Icon }) => (
            <div
              key={title}
              className="group rounded-2xl ring-1 ring-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition-colors p-5 md:p-6"
            >
              <div className="flex items-start gap-4">
                <span className="inline-grid place-items-center size-11 rounded-xl ring-1 ring-white/10
                                  group-hover:ring-[--color-gold] transition-colors">
                  <Icon className="size-5 group-hover:text-[--color-gold] transition-colors" />
                </span>
                <div>
                  <h3 className="text-base md:text-lg font-semibold tracking-tight
                                 group-hover:text-[--color-gold] transition-colors">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm opacity-90">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
