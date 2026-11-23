"use client";

import { useEffect, useState } from "react";
import ArsenalSection from "@/components/ArsenalSection";
import AwardsAndReviewsSection from "@/components/AwardsAndReviewsSection";
import BookingSection from "@/components/BookingSection";
import DirectorsBriefcaseModal from "@/components/DirectorsBriefcaseModal";
import EditorialMarquee from "@/components/EditorialMarquee";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PortfolioVaultSection from "@/components/PortfolioVaultSection";
import ScreeningModal from "@/components/ScreeningModal";
import SiteFooter from "@/components/SiteFooter";
import TimelineWorkflowSection from "@/components/TimelineWorkflowSection";
import type { ProjectCategory, ScreeningVideo } from "@/types/portfolio";

const showreel: ScreeningVideo = {
  title: "2026 DIRECTOR'S CUT — MASTER SHOWREEL",
  client: "ZAIN ANWAR",
  duration: "02:18:14",
  specs: "ARRI ALEXA 35 • DOLBY VISION • 24FPS",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
  description:
    "Zain Anwar — commercials, AI visual synthesis, trailers, and custom DaVinci Resolve film grading.",
};

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [selectedVideo, setSelectedVideo] = useState<ScreeningVideo | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProjectCategory>("all");
  const [briefcaseOpen, setBriefcaseOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(0);

  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openBriefcase = (index?: number) => {
    if (typeof index === "number") setActiveCaseStudy(index);
    setBriefcaseOpen(true);
  };

  return (
    <div className="bg-[#120D16] text-[#F7F3F9] min-h-screen font-body selection:bg-[#E8A598] selection:text-[#120D16] overflow-x-hidden">
      <Navbar
        scrollTo={scrollTo}
        activeSection={activeSection}
        onOpenBriefcase={() => setBriefcaseOpen(true)}
      />

      <HeroSection
        onPlayShowreel={() => setSelectedVideo(showreel)}
        onOpenBriefcase={() => setBriefcaseOpen(true)}
      />

      <EditorialMarquee />

      <PortfolioVaultSection
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onSelectVideo={setSelectedVideo}
        onOpenBriefcase={openBriefcase}
      />

      <TimelineWorkflowSection />

      <ArsenalSection onOpenBriefcase={openBriefcase} />

      <AwardsAndReviewsSection />

      <BookingSection />

      <SiteFooter />

      {selectedVideo && (
        <ScreeningModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}

      {briefcaseOpen && (
        <DirectorsBriefcaseModal
          activeIndex={activeCaseStudy}
          setActiveIndex={setActiveCaseStudy}
          onClose={() => setBriefcaseOpen(false)}
          onPlayCase={(video) => {
            setBriefcaseOpen(false);
            setSelectedVideo(video);
          }}
        />
      )}

    </div>
  );
}
