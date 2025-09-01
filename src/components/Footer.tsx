"use client";
import { useState } from "react";
import Modal from "@/components/Modal";

export default function Footer() {
  const [openVision, setOpenVision] = useState(false);
  const [openLeader, setOpenLeader] = useState(false);
  const [openPrivacy, setOpenPrivacy] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="relative border-t border-white/5 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setOpenVision(true)}
              className="rounded-2xl px-4 py-2 ring-1 ring-white/10 bg-white/5 hover:bg-white/10 transition-colors"
            >
              Vision &amp; Mission
            </button>
            <button
              onClick={() => setOpenLeader(true)}
              className="rounded-2xl px-4 py-2 ring-1 ring-white/10 bg-white/5 hover:bg-white/10 transition-colors"
            >
              Leadership
            </button>
            <button
              onClick={() => setOpenPrivacy(true)}
              className="rounded-2xl px-4 py-2 ring-1 ring-white/10 bg-white/5 hover:bg-white/10 transition-colors"
            >
              Privacy Policy
            </button>
            <a
              href="mailto:hello@eidpalm.com"
              className="rounded-2xl px-4 py-2 ring-1 ring-[--color-emerald] text-[--color-emerald] hover:bg-[--color-emerald]/10 transition-colors"
            >
              Get in touch
            </a>
          </div>

          <div className="ml-auto text-sm opacity-80">Eid Palm</div>
        </div>

        <p className="mt-6 text-xs opacity-60">© {year} Culture Element LLC. All rights reserved.</p>
      </div>

      {/* Vision & Mission */}
      <Modal open={openVision} onClose={() => setOpenVision(false)} title="Vision & Mission">
        <p>
          <strong>Vision:</strong> Bring a modern, elegant centerpiece to Eid that gathers families,
          sparks pride in heritage, and feels magical day and night.
        </p>
        <p>
          <strong>Mission:</strong> Design safe, premium products and educational Zeena experiences
          that make celebrating and learning effortless—at home and in public spaces.
        </p>
      </Modal>

      {/* Leadership */}
      <Modal open={openLeader} onClose={() => setOpenLeader(false)} title="Leadership">
        <p>
          Eid Palm is led by Naser Batat (Founder &amp; CEO), supported by a network of designers,
          educators, and manufacturing partners committed to quality, safety, and cultural
          authenticity.
        </p>
      </Modal>

      {/* Privacy Policy */}
      <Modal open={openPrivacy} onClose={() => setOpenPrivacy(false)} title="Privacy Policy">
        <p>
          We collect the minimal information needed to record preorder interest (name, email, and
          optional country). We do not sell personal data. Data is used to contact you about
          product updates and launch details, and can be deleted on request at any time by emailing
          hello@eidpalm.com.
        </p>
      </Modal>
    </footer>
  );
}
