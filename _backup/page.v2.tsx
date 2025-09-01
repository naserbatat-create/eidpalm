"use client";

import React, { useRef, useState } from "react";
import FeatureMosaic from "@/components/FeatureMosaic";
import DesignVotes from "@/components/DesignVotes";

export default function Page() {
  const [openModal, setOpenModal] = useState<null | "vision" | "leadership" | "privacy">(null);

  return (
    <main className="min-h-dvh bg-neutral-950 text-neutral-100 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-neutral-950/80 backdrop-blur border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <a href="/" className="flex items-center">
            <img src="/logo.svg" alt="Eid Palm" className="h-8 w-auto ml-2" />
          </a>

          <nav className="ml-auto flex items-center gap-6 text-sm">
            <a href="#story" className="navlink">Story</a>
            <a href="#showcase" className="navlink">Showcase</a>
            <a href="#features" className="navlink">Features</a>
            <a href="#votes" className="navlink">Votes</a>
            <a href="#preorder" className="navlink navlink--preorder">Preorder</a>
            <a href="#contact" className="navlink">Contact</a>
          </nav>
        </div>
      </header>

      {/* Story */}
      <section id="story" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Eid Palm — rooted in heritage, lit by innovation.
            </h1>
            <p className="mt-4 text-neutral-300 leading-relaxed">
              A modern centerpiece that gathers family and friends. By day, a sculptural silhouette; by night,
              a softly illuminated icon. Pair with Zeena ornaments and the PalmMena app to discover stories,
              traditions, and playful learning around Eid.
            </p>

            <div className="mt-6">
              <button
                onClick={() => setOpenModal("vision")}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border border-[color:var(--brand-gold,#D4AF37)] text-[color:var(--brand-gold,#D4AF37)] hover:bg-[color:var(--brand-gold,#D4AF37)]/10 transition"
              >
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M12.293 2.293a1 1 0 011.414 0l4 4A1 1 0 0117 8h-3a4 4 0 00-4 4v3a1 1 0 11-2 0v-3a6 6 0 016-6h3l-2.293-2.293a1 1 0 010-1.414z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Media placeholder; replace with your video component if you like */}
          <div className="rounded-3xl border border-neutral-800/80 p-2">
            <div className="aspect-video rounded-2xl bg-neutral-900" />
            <div className="mt-3">
              <h3 className="text-lg font-medium">Teaser</h3>
              <p className="text-sm text-neutral-400">Short glimpse of the Eid Palm glow and texture.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section id="showcase" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-semibold">Showcase</h2>
        <p className="mt-2 text-neutral-400">Titles/captions are below each card. Hover to play each video.</p>
        {/* your existing grid/cards live here */}
      </section>

      {/* Features (8 tiles) */}
      <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center rounded-full border border-[color:var(--brand-gold,#D4AF37)] px-3 py-1 text-xs tracking-wide text-[color:var(--brand-gold,#D4AF37)] bg-[color:var(--brand-gold,#D4AF37)]/5">
            Features
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-[color:var(--brand-gold,#D4AF37)] via-[color:var(--brand-gold,#D4AF37)]/30 to-transparent" />
        </div>

        <h2 className="mt-4 text-2xl font-semibold">Design that celebrates</h2>
        <p className="mt-2 text-neutral-400">Elegant by day, radiant by night. Safe materials, timeless silhouette.</p>

        <div className="mt-8">
          <FeatureMosaic />
        </div>
      </section>

      {/* Votes (uses component with wide 21:9 cards) */}
      <DesignVotes />

      {/* Footer (light) */}
      <footer id="contact" className="mt-16 bg-white text-neutral-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <img src="/logo-mark.svg" alt="Eid Palm" className="h-12 w-auto" />
          </div>

          {/* Get in touch */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">Get in touch</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="mailto:halla@eidpalm.com" className="footer-link">halla@eidpalm.com</a>
              </li>
              <li className="text-neutral-700">+971 55 516 6112</li>
            </ul>
          </div>

          {/* Links (policy links share the same gold color) */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">Links</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><button onClick={() => setOpenModal("vision")} className="footer-link">Vision &amp; Mission</button></li>
              <li><button onClick={() => setOpenModal("leadership")} className="footer-link">Leadership</button></li>
              <li><button onClick={() => setOpenModal("privacy")} className="footer-link">Privacy Policy</button></li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">Social</h4>
            <div className="mt-3 flex items-center gap-4 text-sm">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="footer-link">Instagram</a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="footer-link">X</a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-600">
          © {new Date().getFullYear()} Culture Element LLC
        </div>
      </footer>

      {/* Modals */}
      <Modal title="Vision & Mission" open={openModal === "vision"} onClose={() => setOpenModal(null)}>
        <p className="text-neutral-300">
          We celebrate today and teach tomorrow—bringing families together around a modern
          symbol of heritage, learning, and light.
        </p>
      </Modal>

      <Modal title="Leadership" open={openModal === "leadership"} onClose={() => setOpenModal(null)}>
        <p className="text-neutral-300">
          The Eid Palm team blends product design, culture, and technology—guided by a vision
          to make meaningful celebrations beautifully simple.
        </p>
      </Modal>

      <Modal title="Privacy Policy" open={openModal === "privacy"} onClose={() => setOpenModal(null)}>
        <p className="text-neutral-300">
          We respect your privacy. Our app and site collect only what’s needed to improve your
          experience. No selling of personal data. Full policy coming soon.
        </p>
      </Modal>
    </main>
  );
}

function Modal({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  React.useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    if (!open && dlg.open) dlg.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="backdrop:bg-black/60 rounded-2xl border border-neutral-800 bg-neutral-950 w-full max-w-lg p-0"
      onClose={onClose}
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="rounded-lg px-2 py-1 text-sm text-neutral-400 hover:text-white">
            Close
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </dialog>
  );
}
