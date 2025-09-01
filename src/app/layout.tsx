import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/Header";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { Inter_Tight, Noto_Kufi_Arabic } from "next/font/google";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const notoKufiArabic = Noto_Kufi_Arabic({ subsets: ["arabic"], variable: "--font-noto-kufi", display: "swap" });

export const metadata: Metadata = {
  title: "Eid Palm",
  description: "Unforgettable Moments & more",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${interTight.className} ${notoKufiArabic.variable} bg-background text-foreground`}>
        <SmoothScrollProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="pt-16">{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
