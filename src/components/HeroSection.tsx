"use client";

import { ArrowDownRight, ArrowUpRight, Play } from "lucide-react";
import { projects } from "@/data/projects";

const featured = projects[4];

export default function HeroSection({ onPlayShowreel, onOpenBriefcase }: {
  onPlayShowreel: () => void;
  onOpenBriefcase: () => void;
}) {
  return (
    <section id="hero" className="showcase-hero page-width">
      <div className="hero-copy">
        <p className="eyebrow">Zain Anwar · Video editor & motion designer</p>
        <h1>Good footage.<br />Considered cuts.</h1>
        <p className="hero-intro">I edit brand films, editorial motion and short-form video. Story, rhythm and the small details that make a sequence work.</p>
        <div className="hero-actions">
          <a href="#vault" className="button button-primary">View selected work <ArrowDownRight aria-hidden="true" /></a>
          <button onClick={onOpenBriefcase} className="button button-text">Project notes <ArrowUpRight aria-hidden="true" /></button>
        </div>
      </div>
      <div className="hero-screen">
        <div className="screen-label"><span>In the viewer</span><span className="timecode">05 / 05</span></div>
        <button className="hero-film" onClick={onPlayShowreel} aria-label={`Watch ${featured.title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={featured.thumbnail} alt="Archival portrait frames and an audio waveform from History in Layers" width="1200" height="675" fetchPriority="high" />
          <span className="film-play"><Play aria-hidden="true" fill="currentColor" /></span>
          <span className="film-watch">Watch film</span>
        </button>
        <div className="viewer-timeline" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
        <div className="film-caption"><div><h2>{featured.title}</h2><p>Editorial motion · Landscape</p></div><span className="timecode">{featured.duration}</span></div>
      </div>
    </section>
  );
}
