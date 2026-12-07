import type { Metadata, Viewport } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAREN — Dew Theory Ceramide Serum",
  description:
    "Dew Theory is a barrier-first ceramide serum that restores skin to its own light. Clinically tested, fragrance free, made in small batches.",
};

export const viewport: Viewport = {
  themeColor: "#efe8df",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} is-loading`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
