"use client";

import { useEffect, useState } from "react";
import { Briefcase, Clapperboard, X } from "lucide-react";
import { LogoLockup } from "@/components/Logo";

const navItems = [
  { id: "hero", label: "01. STUDIO" },
  { id: "vault", label: "02. REELS" },
  { id: "timeline", label: "03. PIPELINE" },
  { id: "arsenal", label: "04. ARSENAL" },
  { id: "booking", label: "05. BOOKING" },
];

export default function Navbar({
  scrollTo,
  activeSection,
  onOpenBriefcase,
}: {
  scrollTo: (id: string) => void;
  activeSection: string;
  onOpenBriefcase: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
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
        <LogoLockup onClick={() => scrollTo("hero")} />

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

        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenBriefcase}
            className="px-3.5 py-2 rounded-lg bg-[#1E1526] border border-[#E8A598]/40 hover:border-[#E8A598] text-[#E8A598] font-tc text-xs tracking-wider flex items-center gap-2 transition-all hover:bg-[#E8A598]/10"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>BRIEFCASE</span>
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
          <div className="pt-3 border-t border-white/10">
            <button
              onClick={() => {
                onOpenBriefcase();
                setMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-lg bg-[#E8A598] text-[#120D16] font-tc font-bold text-xs"
            >
              BRIEFCASE
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
