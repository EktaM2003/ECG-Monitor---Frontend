import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ECG Monitor — Arrhythmia Detection",
  description:
    "Real-time ECG arrhythmia detection powered by machine learning. Classify heartbeats as Normal, Supraventricular, or Ventricular with 98% accuracy.",
  keywords: ["ECG", "arrhythmia", "heart", "machine learning", "detection"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
