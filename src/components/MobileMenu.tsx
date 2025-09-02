"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";

type Item = { label: string; href: string };

export default function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: Item[];
}) {
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={shouldReduce ? { duration: 0 } : { duration: 0.2 }}
        />
      )}

      {open && (
        <motion.nav
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed right-0 top-0 z-50 h-full w-80 max-w-[85vw] bg-[--panel] text-[--foreground] shadow-2xl border-l border-[--gold]"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={shouldReduce ? { duration: 0 } : { type: "tween", duration: 0.25 }}
        >
          <div className="p-4 flex items-center justify-between border-b border-[--surface]">
            <span className="font-semibold tracking-wide">Menu</span>
            <button
              aria-label="Close menu"
              className="p-2 rounded-md hover:bg-white/5"
              onClick={onClose}
            >
              <span className="block h-5 w-5 leading-none text-xl">×</span>
            </button>
          </div>

          <ul className="p-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-lg px-3 py-3 text-base hover:bg-white/5"
                  onClick={onClose}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
