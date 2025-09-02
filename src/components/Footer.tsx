"use client";
import React from "react";
import Modal from "./Modal";
import { PRIVACY_TEXT } from "../content/privacy";

function Social({ href, label, svg }: { href: string; label: string; svg: React.ReactNode }) {
  return (
    <a href={href} aria-label={label} target="_blank" rel="noreferrer"
       className="p-2 rounded-full bg-black/5 hover:bg-[#c7941a]/15 transition">
      {svg}
    </a>
  );
}

export default function Footer() {
  const [vm, setVM] = React.useState(false);
  const [ceo, setCEO] = React.useState(false);
  const [pp, setPP] = React.useState(false);

  return (
    <footer id="contact" className="bg-white text-[#0c1a16]">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-10 grid md:grid-cols-3 gap-8">

        {/* LEFT: Logo + copyright */}
        <div className="space-y-3">
          <img src="/brand/eidpalm_logo.svg" alt="Eid Palm" className="h-24 w-auto" />
          <div className="text-sm opacity-60">© 2025 Culture Element LLC</div>
        </div>

        {/* MIDDLE: Get in touch + socials */}
        <div className="space-y-3">
          <div className="text-sm">
            <div className="font-semibold">Get in touch</div>
            <a href="mailto:halla@eidpalm.com" className="text-[#c7941a] hover:underline">halla@eidpalm.com</a><br/>
            <span>+971 55 516 6112</span><br/>
            <span>UAE – KSA – Qatar</span>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Social href="https://www.instagram.com/eid.palm/?hl=en" label="Instagram"
              svg={<svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a5.5 5.5 0 1 1 0 11.001 5.5 5.5 0 0 1 0-11zM19 6.8a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z"/></svg>} />
            <Social href="https://www.linkedin.com/company/eid-palm/about/" label="LinkedIn"
              svg={<svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.3c0-1.26-.02-2.88-1.76-2.88-1.77 0-2.04 1.38-2.04 2.8V21h-4z"/></svg>} />
            <Social href="https://www.facebook.com/profile.php?id=61563859272870" label="Facebook"
              svg={<svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M13 22v-8h3l1-4h-4V7c0-1.1.9-2 2-2h2V1h-3a5 5 0 0 0-5 5v3H7v4h2v8h4z"/></svg>} />
          </div>
        </div>

        {/* RIGHT: More — plain links */}
        <div>
          <div className="font-semibold mb-3">More</div>
          <ul className="space-y-2">
            <li><a onClick={()=>setVM(true)} className="cursor-pointer hover:text-[#c7941a]">Vision &amp; Mission</a></li>
            <li><a onClick={()=>setCEO(true)} className="cursor-pointer hover:text-[#c7941a]">Founder &amp; CEO</a></li>
            <li><a onClick={()=>setPP(true)} className="cursor-pointer hover:text-[#c7941a]">Privacy &amp; Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Modals with updated copy */}
      <Modal open={vm} onClose={()=>setVM(false)} title="Vision & Mission">
        <p><strong>Vision:</strong> To redefine the Islamic festivities through innovation and cultural pride.</p>
        <p className="mt-3"><strong>Mission:</strong> Creating meaningful, modern, and memorable experiences for families through smart, culturally inspired products and platforms.</p>
        <p className="mt-3"><strong>Values</strong></p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Authenticity:</strong> Committing to genuine cultural representation in every product, ensuring that each item not only decorates but also resonates with the deep-rooted traditions of Eid along culture.</li>
          <li><strong>Innovation:</strong> Continually embracing new technologies and creative ideas to enhance the customer experience and the functionality of our products.</li>
          <li><strong>Quality:</strong> Upholding the highest standards in manufacturing and design to ensure durability and aesthetic excellence in every product.</li>
          <li><strong>Sustainability:</strong> Advocating for responsible production practices that minimize environmental impact, reflecting our commitment to future generations.</li>
          <li><strong>Customer Centricity:</strong> Placing the customer at the heart of everything we do, ensuring a personalized and satisfying experience.</li>
          <li><strong>Community Engagement:</strong> Actively participating in community activities and fostering connections that strengthen communal bonds and culture.</li>
        </ul>
      </Modal>

      <Modal open={ceo} onClose={()=>setCEO(false)} title="Founder & CEO">
        <p>Naser Batat is the visionary behind the Eid Palm. With a rich background in strategic growth and a passion for cultural storytelling, Naser blends innovation with tradition. As the Head of Commercial Services for Guinness World Records in the MENA and Turkey regions, he has honed his expertise in creating memorable experiences and leading ambitious projects. Above all, Naser is a proud father and a blessed husband, drawing inspiration from his family to bring meaningful ideas to life.</p>
        <p className="mt-3">The Eid Palm is a reflection of Naser’s commitment to bridging heritage and modern celebration. Inspired by his own family and driven by a desire to enrich Eid traditions, he has transformed a heartfelt idea into a beautifully crafted centerpiece that brings families together. His leadership continues to guide the Eid Palm’s journey from concept to homes around the world.</p>
      </Modal>

      <Modal open={pp} onClose={()=>setPP(false)} title="Privacy & Policy">
        {PRIVACY_TEXT.split("\\n\\n").map((p,i)=><p key={i} className="mb-3">{p}</p>)}
      </Modal>
    </footer>
  );
}
