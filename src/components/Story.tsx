"use client";
import { useState } from "react";
import Modal from "@/components/Modal";

export default function Story() {
  const [open, setOpen] = useState(false);

  return (
    <section id="story" className="relative py-16 md:py-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Our Story</h2>
          <p className="mt-4 opacity-90">
            A modern centerpiece rooted in heritage—crafted to bring families together through light,
            learning, and celebration.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 rounded-2xl px-4 py-2 ring-1 ring-white/10 bg-white/5 hover:bg-white/10 transition-colors"
          >
            Learn more
          </button>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="How Eid Palm began">
        <p>
          The idea sparked during a conversation with my daughter, Malak, who wished Eid felt as
          colorful and engaging as other celebrations. That moment set us on a journey to design a
          meaningful “Eid tree” inspired by the palm—an enduring symbol of our heritage in Mecca and
          Medina.
        </p>
        <p>
          We refined the concept with industrial design, integrated safe illumination, and created
          <strong> Zeena</strong> ornaments that can be scanned to learn stories of culture and
          tradition through the PalmMena app. Elegant by day, radiant by night—the Eid Palm gathers
          loved ones and makes every home a place of celebration and learning.
        </p>
      </Modal>
    </section>
  );
}
