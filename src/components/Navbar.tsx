"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LogoLockup } from "@/components/Logo";

const navItems = [
  { id: "hero", label: "Studio" },
  { id: "vault", label: "Work" },
  { id: "timeline", label: "Process" },
  { id: "arsenal", label: "Services" },
  { id: "booking", label: "Contact" },
];

export default function Navbar({ activeSection, onOpenBriefcase }: {
  activeSection: string;
  onOpenBriefcase: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <a href="#hero" aria-label="Zain Anwar home"><LogoLockup /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(item => <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? "location" : undefined}>{item.label}</a>)}
        </nav>
        <button onClick={onOpenBriefcase} className="button button-secondary header-notes">Project notes</button>
        <button className="icon-button menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navItems.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} aria-current={activeSection === item.id ? "location" : undefined}>{item.label}</a>)}<button className="button button-secondary" onClick={() => { setMenuOpen(false); onOpenBriefcase(); }}>Project notes</button></nav>}
    </header>
  );
}
