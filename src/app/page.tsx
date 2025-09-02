"use client";
import React, { useEffect, useState } from "react";
import Marquee from "../components/Marquee";
import VideoCard from "../components/VideoCard";
import Features from "../components/Features";
import Votes from "../components/Votes";
import Preorder from "../components/Preorder";
import Footer from "../components/Footer";
import Modal from "../components/Modal";

export default function Page() {
  const [storyOpen, setStoryOpen] = useState(false);

  useEffect(() => {
    document.querySelectorAll('[title=""]').forEach(el => el.removeAttribute("title"));
  }, []);

  return (
    <main>
      {/* HERO fullscreen centered */}
      <section className="relative min-h-[100svh] grid place-items-center" id="hero">
        <video
          className="absolute inset-0 w-full h-full object-cover object-center"
          src="/Header/header_teaser.mp4"
          poster="/Header/header_teaser_fallback.jpg"
          muted autoPlay playsInline loop preload="metadata"
        />
        <div className="hero-gradient absolute inset-0" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-5xl font-semibold">Unforgettable Moments &amp; Beyond.</h1>
        </div>
      </section>

      <Marquee />
      <div className="section-divider" />

      {/* STORY */}
      <section id="story" className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 grid md:grid-cols-2 gap-8">
        <div className="rounded-2xl overflow-hidden border border-white/10 lift inner-soft">
          <video
            className="w-full h-full object-cover"
            src="/Stroy/ep_%20teaser.mp4"
            poster="/Stroy/ep_%20teaser_fallback.jpg"
            muted playsInline loop preload="metadata" controls
          />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold tracking-wide mb-3">THE EID PALM</h2>
          <p className="text-white/85 leading-relaxed">
            Where heritage stands tall and innovation lights the gathering. Little hands learn through play;
            Arabic calligraphy turns letters into living art; rooms warm with shared stories.
          </p>
          <button
            onClick={() => setStoryOpen(true)}
            className="mt-4 rounded-xl px-5 py-2 ring-1 ring-[#EABE4C] text-white hover:bg-[#EABE4C] hover:text-[#0c1a16]"
          >
            Learn more
          </button>
        </div>

        <Modal open={storyOpen} onClose={() => setStoryOpen(false)} title="From a Spark of Inspiration to a Celebration of Culture">
          <p>The idea for the Eid Palm was born out of a simple yet heartfelt moment: a conversation with my daughter, who once told me she loved the festive vibrancy of other celebrations and wished Eid could feel just as magical. That spark led me on a journey to create something truly special.</p>
          <p className="mt-3">At first, I envisioned a kind of "Eid tree" that could become a centerpiece of family gatherings. With the help of talented designers, we created a visually stunning concept. But as with any meaningful project, the first prototype didn’t quite meet our expectations. That’s when I brought in a professional industrial product engineer to refine the design and add those traditional touches that would make it truly unique.</p>
          <p className="mt-3">Why a palm tree? Because the palm has deep roots in Islamic history, especially in Mecca and Medina, where it’s a symbol of life and heritage. We paired that with elegant Arabic calligraphy and integrated a tech element to make the Eid Palm not just a decoration, but an interactive educational experience.</p>
          <p className="mt-3">Through the PalmMena app, each Zena ornament you hang can be scanned to reveal a story—like how coffee was first brewed in Yemen, or the significance of a particular mosque. This way, the Eid Palm isn’t just about celebration; it’s about learning and passing on traditions in a modern, engaging way.</p>
        </Modal>
      </section>

      <div className="section-divider" />

      {/* SHOWCASE */}
      <section id="showcase" className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <h3 className="text-xl font-bold">Showcase</h3>
        <p className="text-white/80 mt-2 mb-6 max-w-3xl">
          Design that celebrates<br/>
          Elegant by day, radiant by night. Engineered with safe materials and a timeless silhouette.
        </p>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          <VideoCard
            src="/Showcase/showcase_eidpalm_assembly.mp4"
            poster="/Showcase/showcase_eidpalm_assembly_fallback.jpg"
            title="Eid Palm"
            caption="1.6-meter, modular centerpiece featuring built-in, remote-controlled multicolor LED lighting—crafted to showcase elegant design and celebrate cultural heritage. Make Eid the center of your space — beautifully."
          />
          <VideoCard
            src="/Showcase/showcase_zeena.mp4"
            poster="/Showcase/showcase_zeena_fallback.jpg"
            title="Zeena collection"
            caption="Over a hundred vivid, 3D Zeena pieces shaped by Islamic motifs—calligraphy lines, mosque silhouettes, moon-and-star forms. Create your own combinations, personalize the details, and refresh your display for every celebration."
          />
          <VideoCard
            src="/Showcase/showcase_palmmena.mp4"
            poster="/Showcase/showcase_palmmena_fallback.jpg"
            title="PalmMena"
            caption="Pair the PalmMena app with your Eid Palm and Zeena to unlock AR “Oasis” worlds—mini-games, guided stories, and cultural facts—available in Arabic and English."
          />
        </div>

        {/* Mobile swipe */}
        <div className="md:hidden -mx-4 pl-4 pr-6 overflow-x-auto snap-x-mandatory flex gap-4">
          {[
            {src:"/Showcase/showcase_eidpalm_assembly.mp4",poster:"/Showcase/showcase_eidpalm_assembly_fallback.jpg",title:"Eid Palm",caption:"1.6-meter, modular centerpiece featuring built-in, remote-controlled multicolor LED lighting—crafted to showcase elegant design and celebrate cultural heritage. Make Eid the center of your space — beautifully."},
            {src:"/Showcase/showcase_zeena.mp4",poster:"/Showcase/showcase_zeena_fallback.jpg",title:"Zeena collection",caption:"Over a hundred vivid, 3D Zeena pieces shaped by Islamic motifs—calligraphy lines, mosque silhouettes, moon-and-star forms. Create your own combinations, personalize the details, and refresh your display for every celebration."},
            {src:"/Showcase/showcase_palmmena.mp4",poster:"/Showcase/showcase_palmmena_fallback.jpg",title:"PalmMena",caption:"Pair the PalmMena app with your Eid Palm and Zeena to unlock AR “Oasis” worlds—mini-games, guided stories, and cultural facts—available in Arabic and English."},
          ].map((c,i)=>(
            <div key={i} className="min-w-[82%] snap-center">
              <VideoCard {...c} />
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      <Features />

      <div className="section-divider" />

      <Votes />

      <div className="section-divider" />

      <Preorder />

      <div className="section-divider" />

      <Footer />
    </main>
  );
}
