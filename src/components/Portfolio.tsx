"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data/projects";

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

const showreel = projects[4];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [selectedVideo, setSelectedVideo] = useState<ScreeningVideo | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProjectCategory>("all");
  const [briefcaseOpen, setBriefcaseOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: "-80px 0px -45% 0px", threshold: [0, 0.2, 0.5] });
    document.querySelectorAll("main > section[id]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openBriefcase = (index?: number) => {
    if (typeof index === "number") setActiveCaseStudy(index);
    setBriefcaseOpen(true);
  };

  return (
    <div className="portfolio-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar
        activeSection={activeSection}
        onOpenBriefcase={() => setBriefcaseOpen(true)}
      />

      <main id="main-content">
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

      <section id="arsenal" className="services-section section-space page-width" aria-labelledby="services-title">
        <div className="section-heading"><div><p className="eyebrow">03 / Services</p><h2 id="services-title">The work around the cut</h2></div><p>Editing, finishing and the details<br />between picture and sound</p></div>
        <div className="services-grid">{[
          { title: "Video editing", text: "A clear story, deliberate pacing and transitions that serve the footage. Edits for brand films, visual stories and social content." },
          { title: "Color & finishing", text: "Balanced images and a consistent visual mood. A finishing pass that brings each sequence together." },
          { title: "Motion & sound", text: "Titles, visual accents and sound-led transitions that give the edit its own identity." },
        ].map((service, index) => <article key={service.title}><span className="timecode">{String(index + 1).padStart(2, "0")}</span><h3>{service.title}</h3><p>{service.text}</p></article>)}</div>
      </section>

      <BookingSection />

      </main>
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
