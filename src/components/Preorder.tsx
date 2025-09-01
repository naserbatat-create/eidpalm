"use client";
import { useState } from "react";
import Modal from "@/components/Modal";

export default function Preorder() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const FORM_ENDPOINT = "https://formspree.io/f/movnalpw"; // update if you have a new endpoint

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const data = new FormData(e.currentTarget);
    data.append("_subject", "Eid Palm — Preorder Interest");
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, mode: "no-cors" });
      if (res) setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="preorder" className="relative py-16 md:py-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Preorder</h2>
          <button
            onClick={() => setOpen(true)}
            className="rounded-2xl px-4 py-2 ring-1 ring-[--color-gold] text-[--color-gold] hover:bg-[--color-gold]/10 transition-colors"
          >
            Preorder Interest
          </button>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Reserve your Eid Palm benefits">
        <ul className="list-disc pl-6 mb-6 space-y-1">
          <li>No commitment—just register interest</li>
          <li>Early-bird discount</li>
          <li>Bonus Zeena set</li>
          <li>Priority shipping</li>
          <li>12-month warranty</li>
        </ul>

        {status === "success" ? (
          <p className="text-[--color-emerald]">Thank you! We have recorded your interest.</p>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-3">
            <input name="name" required placeholder="Your name" className="bg-white/5 ring-1 ring-white/10 rounded-xl px-4 py-2 outline-none focus:ring-[--color-emerald]" />
            <input type="email" name="email" required placeholder="Email" className="bg-white/5 ring-1 ring-white/10 rounded-xl px-4 py-2 outline-none focus:ring-[--color-emerald]" />
            <input name="country" placeholder="Country" className="bg-white/5 ring-1 ring-white/10 rounded-xl px-4 py-2 outline-none focus:ring-[--color-emerald]" />
            <button disabled={status==="loading"} className="mt-2 rounded-2xl px-4 py-2 ring-1 ring-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-60">
              {status==="loading" ? "Sending..." : "Send"}
            </button>
          </form>
        )}
      </Modal>
    </section>
  );
}
