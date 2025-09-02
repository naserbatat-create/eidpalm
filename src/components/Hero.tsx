"use client";
import React from "react";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[100svh] grid place-items-center">
      <video
        className="absolute inset-0 w-full h-full object-cover object-center"
        src="/Header/header_teaser.mp4"
        poster="/Header/header_teaser_fallback.jpg"
        muted
        autoPlay
        playsInline
        loop
        preload="metadata"
      />
      <div className="hero-gradient absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-semibold">
          Unforgettable Moments &amp; Beyond.
        </h1>
      </div>
    </section>
  );
}
