import type { Metadata, Viewport } from "next";
import React from "react";
import "./globals.css";
import Header from "../components/Header";

export const metadata: Metadata = {
  title: "Eid Palm",
  description: "Unforgettable Moments & Beyond",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#01241B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/Header/header_teaser_fallback.jpg" />
      </head>
      <body className="bg-[#01241B] text-[#F6FBF9]">
        <a id="top" className="sr-only">top</a>
        <Header />
        {children}
      </body>
    </html>
  );
}
