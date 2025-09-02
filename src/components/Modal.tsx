"use client";
import React from "react";

export default function Modal({
  open, onClose, title, children
}: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl rounded-2xl bg-white text-[#0c1a16] shadow-xl">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="px-3 py-1 rounded-md bg-black/5 hover:bg-black/10">Close</button>
        </div>
        <div className="px-6 py-5 max-h-[70vh] overflow-y-auto leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
