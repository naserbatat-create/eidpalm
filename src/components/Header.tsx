"use client";
import Link from "next/link";
import React from "react";

const NAV = [
  { id: "story", label: "Story" },
  { id: "showcase", label: "Showcase" },
  { id: "features", label: "Features" },
  { id: "votes", label: "Votes" },
  { id: "preorder", label: "Preorder" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [active, setActive] = React.useState<string>("");

  React.useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-60% 0px -35% 0px", threshold: 0.01 }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0a2c23]/95 backdrop-blur border-b border-[#E4B84C33]">
      <nav className="mx-auto max-w-6xl px-3 md:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <img src="/brand/eidpalm_logo.svg" alt="Eid Palm" className="h-11 md:h-10 w-auto" />
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {NAV.map(({ id, label }) => {
            const isActive = active === id;
            // Special color logic for Preorder: gold by default, white when active
            const base =
              id === "preorder"
                ? (isActive ? "text-white" : "text-amber-400 hover:text-white")
                : (isActive ? "text-amber-400" : "text-white/85 hover:text-white");

            return (
              <li key={id}>
                <a href={`#${id}`} className={`relative transition-colors ${base}`}>
                  {label}
                  <span
                    className={`absolute -bottom-2 left-0 h-0.5 transition-all duration-200
                      ${isActive ? (id === "preorder" ? "bg-white" : "bg-[#E4B84C]") : "bg-transparent"} 
                      ${isActive ? "w-full opacity-100" : "w-0 opacity-0"}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="h-px bg-[#E4B84C33]" />
    </header>
  );
}
