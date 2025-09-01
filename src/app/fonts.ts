import { Inter_Tight, Noto_Kufi_Arabic } from "next/font/google";

export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400","500","600","700"],
  display: "swap",
  variable: "--font-inter-tight",
});

export const notoKufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["400","500","600","700"],
  display: "swap",
  variable: "--font-noto-kufi",
});
