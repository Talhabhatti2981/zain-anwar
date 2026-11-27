import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";

const jakarta = localFont({ src: "./fonts/jakarta.woff2", weight: "300 700", variable: "--font-jakarta", display: "swap" });
const jetbrains = localFont({ src: "./fonts/jetbrains.woff2", weight: "400 700", variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "Zain Anwar — Video Editor & Motion Designer",
  description:
    "Explore Zain Anwar’s video editing portfolio: brand films, visual stories and short edits. Discover color grading, motion and remote post-production services.",
  openGraph: { title: "Zain Anwar — Video Editor & Visual Storyteller", description: "Five films. A considered approach to video editing, color and visual storytelling.", type: "website", locale: "en_US" },
  twitter: { card: "summary", title: "Zain Anwar — Video Editing Portfolio", description: "Selected films, color grading and visual storytelling by Zain Anwar." },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
