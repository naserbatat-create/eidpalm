"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative isolate">
      <div className="relative grid min-h-[78svh] place-items-center overflow-hidden bg-[radial-gradient(120%_80%_at_50%_120%,theme(colors.gold)/0.12,transparent_60%),linear-gradient(to_bottom,theme(colors.background),theme(colors.surface))]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/2 size-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-white/20" />
          <div className="absolute left-1/2 top-1/2 size-[80vmin]  -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-white/10" />
        </div>

        <div className="mx-auto max-w-5xl px-4 text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-semibold tracking-tight"
          >
            Unforgettable Moments &amp; more
          </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="text-base md:text-lg text-foreground/80"
        >
          Elegant by day, radiant by night. Engineered with safe materials and a timeless silhouette.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-3"
        >
          <a
            href="#preorder"
            className="rounded-2xl bg-gold px-5 py-3 text-sm font-medium text-background shadow-lg shadow-gold/20 transition hover:opacity-90"
          >
            Preorder
          </a>
          <a
            href="#showcase"
            className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-medium transition hover:border-foreground/40"
          >
            See showcase
          </a>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
