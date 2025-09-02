"use client";
import React, { useState } from "react";
import Modal from "./Modal";

const API = (process.env.NEXT_PUBLIC_API_BASE || "") + "/api";
const FALLBACK_FORMSPREE = "https://formspree.io/f/movnalpw";

export default function Preorder() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const data = new FormData(e.currentTarget);
    data.append("_subject", "Eid Palm Preorder");

    // Prefer PHP endpoint if available
    const target = process.env.NEXT_PUBLIC_API_BASE ? (API + "/preorder.php") : FALLBACK_FORMSPREE;

    try {
      const res = await fetch(target, { method: "POST", body: data, headers: { "Accept": "application/json" } });
      if (res.ok) {
        setStatus("success");
        (e.currentTarget as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="preorder" className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-start">
      <div>
        <h3 className="text-2xl font-bold mb-3">Preorder Eid Palm</h3>
        <p className="text-white/80 mb-6">Be among the first to welcome the Eid Palm into your home. Limited early batch with special Zeena set.</p>

        <form onSubmit={onSubmit} className="grid grid-cols-2 gap-3">
          <input name="name" required aria-label="Full name" placeholder="Full name" className="col-span-2 md:col-span-1 rounded-xl bg-white/10 border border-white/15 px-4 py-3" />
          <input name="country" required aria-label="Country" placeholder="Country" className="col-span-2 md:col-span-1 rounded-xl bg-white/10 border border-white/15 px-4 py-3" />
          <input name="email" required type="email" aria-label="Email address" placeholder="Email address" className="col-span-2 md:col-span-1 rounded-xl bg-white/10 border border-white/15 px-4 py-3" />
          <input name="phone" aria-label="Phone number" placeholder="Phone number" className="col-span-2 md:col-span-1 rounded-xl bg-white/10 border border-white/15 px-4 py-3" />
          <button disabled={status==="loading"} className="col-span-2 rounded-xl bg-[#E4B84C] text-[#0c1a16] font-semibold py-3 hover:brightness-110 transition">
            {status==="loading" ? "Submitting..." : "Reserve now"}
          </button>
        </form>

        {status==="success" && <div className="mt-2 text-emerald-300">Thanks! We will notify you about availability.</div>}
        {status==="error" && <div className="mt-2 text-red-300">Something went wrong. Please try again.</div>}

        <p className="text-xs text-white/60 mt-3">We’ll only use your email to notify you about preorder availability.</p>

        <button onClick={()=>setOpen(true)} className="mt-4 rounded-xl px-5 py-2 ring-1 ring-[#EABE4C] text-white hover:bg-[#EABE4C] hover:text-[#0c1a16]">
          Learn more
        </button>
      </div>

      {/* Slightly smaller image on md+ */}
      <div className="rounded-2xl overflow-hidden border border-white/10 inner-soft w-full md:max-w-md md:justify-self-end">
        <img src="/Preorder/Preorder_image.jpg" alt="Preorder" className="w-full h-full object-contain bg-black/10" loading="lazy"/>
      </div>

      <Modal open={open} onClose={()=>setOpen(false)} title="Preorder benefits">
        <ul className="list-disc pl-5 space-y-2">
          <li>No commitment — reserve now, pay later</li>
          <li>Early-bird discount</li>
          <li>Free bonus Zeena set and more</li>
          <li>Priority shipping window</li>
          <li>Extended warranty (12 months)</li>
        </ul>
      </Modal>
    </section>
  );
}
