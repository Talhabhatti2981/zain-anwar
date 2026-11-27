"use client";

import { ArrowUpRight, Play } from "lucide-react";
import { projects } from "@/data/projects";
import type { ProjectCategory, ScreeningVideo } from "@/types/portfolio";

const tabs: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "commercials", label: "Brand films" },
  { id: "music", label: "Editorial motion" },
  { id: "trailers", label: "Type & social" },
];

export default function PortfolioVaultSection({ selectedCategory, setSelectedCategory, onSelectVideo, onOpenBriefcase }: {
  selectedCategory: "all" | ProjectCategory;
  setSelectedCategory: (category: "all" | ProjectCategory) => void;
  onSelectVideo: (video: ScreeningVideo) => void;
  onOpenBriefcase: (index: number) => void;
}) {
  const filtered = selectedCategory === "all" ? projects : projects.filter(project => project.category === selectedCategory);
  return (
    <section id="vault" className="work-section section-space page-width" aria-labelledby="work-title">
      <div className="section-heading"><div><p className="eyebrow">01 / Selected work</p><h2 id="work-title">On the timeline</h2></div><p>Five edits, from portrait-led stories<br />to brand animation and kinetic type</p></div>
      <div className="work-filters" aria-label="Filter projects">{tabs.map(tab => <button key={tab.id} aria-pressed={selectedCategory === tab.id} onClick={() => setSelectedCategory(tab.id)}>{tab.label}{tab.id === "all" && <span className="timecode">{projects.length}</span>}</button>)}</div>
      <p className="sr-only" aria-live="polite">{filtered.length} projects shown</p>
      <div className="work-grid">
        {filtered.map(item => {
          const portrait = item.specs.includes("Vertical");
          return (
            <article key={item.id} className={`work-card ${portrait ? "work-card--portrait" : "work-card--landscape"}`}>
              <button className="work-poster" onClick={() => onSelectVideo(item)} aria-label={`Play ${item.title}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.thumbnail} alt={item.description} loading="lazy" width={portrait ? 675 : 1200} height={portrait ? 1200 : 675} />
                <span className="poster-play"><Play aria-hidden="true" fill="currentColor" /><span>Watch film</span></span>
              </button>
              <div className="work-details">
                <div className="project-meta"><span className="timecode">{String(item.id).padStart(2, "0")}</span><span>{item.specs}</span><span className="timecode">{item.duration}</span></div>
                <h3><button onClick={() => onSelectVideo(item)}>{item.title}</button></h3>
                <p className="work-description">{item.description}</p>
                <button className="project-detail button button-text" onClick={() => onOpenBriefcase(item.id - 1)}>Project notes <ArrowUpRight aria-hidden="true" /></button>
              </div>
            </article>
          );
        })}
      </div>
      <div className="work-end"><span>Have a sequence in mind?</span><a href="#booking" className="button button-text">Let’s talk about your edit <ArrowUpRight aria-hidden="true" /></a></div>
    </section>
  );
}
