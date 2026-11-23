"use client";

import { useEffect, useState } from "react";
import {
  Aperture,
  Briefcase,
  Clapperboard,
  Github,
  X,
} from "lucide-react";

const navItems = [
  { id: "hero", label: "01. STUDIO" },
  { id: "vault", label: "02. REELS" },
  { id: "timeline", label: "03. PIPELINE" },
  { id: "arsenal", label: "04. ARSENAL" },
  { id: "booking", label: "05. BOOKING" },
];

function formatTimecode(totalFrames: number) {
  const fps = 24;
  const ff = String(totalFrames % fps).padStart(2, "0");
  const totalSec = Math.floor(totalFrames / fps);
  const ss = String(totalSec % 60).padStart(2, "0");
  const mm = String(Math.floor((totalSec / 60) % 60)).padStart(2, "0");
  const hh = String(Math.floor(totalSec / 3600) % 24).padStart(2, "0");
  return `${hh}:${mm}:${ss}:${ff}`;
}

export default function Navbar({
  scrollTo,
  activeSection,
  onOpenDeploy,
  onOpenBriefcase,
}: {
  scrollTo: (id: string) => void;
  activeSection: string;
  onOpenDeploy: () => void;
  onOpenBriefcase: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [frames, setFrames] = useState(14208);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    const timer = setInterval(() => setFrames((f) => f + 1), 42);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(timer);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#120D16]/90 backdrop-blur-xl border-b border-[#E8A598]/20 py-3 shadow-2xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div
          onClick={() => scrollTo("hero")}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full border border-[#E8A598]/60 bg-[#1D1424] flex items-center justify-center relative overflow-hidden group-hover:border-[#FF6F61] transition-colors">
            <Aperture className="w-5 h-5 text-[#E8A598] group-hover:rotate-90 transition-transform duration-500" />
          </div>
          <div>
            <div className="font-editorial font-bold text-lg tracking-[0.2em] text-[#F7F3F9]">
              ZAIN<span className="text-[#E8A598]">.ANWAR</span>
            </div>
            <div className="font-tc text-[10px] text-[#4FD1C5] tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4FD1C5] animate-ping" />
              TC {formatTimecode(frames)}
            </div>
          </div>
        </div>

        <nav className="hidden lg:flex items-center space-x-7">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`font-tc text-xs tracking-widest transition-colors py-1 relative ${
                activeSection === item.id
                  ? "text-[#E8A598]"
                  : "text-[#B8AEC2] hover:text-[#F7F3F9]"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#E8A598] via-[#FF6F61] to-[#4FD1C5]" />
              )}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-3">
          <button
            onClick={onOpenBriefcase}
            className="px-3.5 py-2 rounded-lg bg-[#1E1526] border border-[#E8A598]/40 hover:border-[#E8A598] text-[#E8A598] font-tc text-xs tracking-wider flex items-center gap-2 transition-all hover:bg-[#E8A598]/10"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>BRIEFCASE</span>
          </button>

          <button
            onClick={onOpenDeploy}
            className="px-3.5 py-2 rounded-lg bg-[#1E1526] border border-white/10 hover:border-[#FF6F61]/60 text-[#F7F3F9] font-tc text-xs tracking-wider flex items-center gap-2 transition-all"
          >
            <Github className="w-3.5 h-3.5 text-[#FF6F61]" />
            <span>NEXT.JS + GIT</span>
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 rounded-lg border border-[#E8A598]/30 text-[#E8A598]"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Clapperboard className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-[#17101D]/98 backdrop-blur-2xl border-b border-[#E8A598]/30 px-6 py-5 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollTo(item.id);
                setMenuOpen(false);
              }}
              className="block w-full text-left font-tc text-xs tracking-widest py-2 text-[#F7F3F9] hover:text-[#E8A598]"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onOpenBriefcase();
                setMenuOpen(false);
              }}
              className="flex-1 py-2.5 rounded-lg bg-[#E8A598] text-[#120D16] font-tc font-bold text-xs"
            >
              BRIEFCASE
            </button>
            <button
              onClick={() => {
                onOpenDeploy();
                setMenuOpen(false);
              }}
              className="flex-1 py-2.5 rounded-lg border border-[#FF6F61] text-[#FF6F61] font-tc font-bold text-xs"
            >
              NEXT.JS & GIT
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
