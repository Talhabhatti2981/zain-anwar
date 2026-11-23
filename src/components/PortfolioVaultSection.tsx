"use client";

import { useRef, useState } from "react";
import { ChevronRight, Film, Play, Sliders } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project, ProjectCategory, ScreeningVideo } from "@/types/portfolio";

const tabs: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "commercials", label: "BRANDS" },
  { id: "ai-vfx", label: "AI & VFX" },
  { id: "music", label: "MUSIC" },
  { id: "trailers", label: "TRAILERS" },
];

export default function PortfolioVaultSection({
  selectedCategory,
  setSelectedCategory,
  onSelectVideo,
  onOpenBriefcase,
}: {
  selectedCategory: "all" | ProjectCategory;
  setSelectedCategory: (category: "all" | ProjectCategory) => void;
  onSelectVideo: (video: ScreeningVideo) => void;
  onOpenBriefcase: (index: number) => void;
}) {
  const [sliderPos, setSliderPos] = useState(52);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleSliderMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos(Math.round((x / rect.width) * 100));
  };

  const filtered: Project[] =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="vault" className="py-20 bg-[#120D16] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mb-16 p-6 sm:p-8 rounded-3xl plum-card shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
            <div>
              <div className="font-tc text-xs text-[#4FD1C5] tracking-widest uppercase flex items-center gap-2 mb-1">
                <Sliders className="w-4 h-4" />
                <span>DI COLOR SUITE • DRAG TO COMPARE</span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F7F3F9]">
                LOG RAW vs. Velvet Rose Film LUT
              </h3>
            </div>
            <div className="font-tc text-xs text-[#E8A598] bg-[#120D16] px-4 py-2 rounded-lg border border-[#E8A598]/30">
              SPLIT: {sliderPos}% GRADED / {100 - sliderPos}% LOG
            </div>
          </div>

          <div
            ref={sliderRef}
            onMouseMove={(e) => e.buttons === 1 && handleSliderMove(e.clientX)}
            onClick={(e) => handleSliderMove(e.clientX)}
            onTouchMove={(e) => e.touches[0] && handleSliderMove(e.touches[0].clientX)}
            className="relative aspect-[16/8] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1600&q=80"
              alt="Un-graded LOG Footage"
              className="absolute inset-0 w-full h-full object-cover filter saturate-[0.28] contrast-[0.72] brightness-[1.08]"
            />
            <span className="absolute top-4 right-4 px-3 py-1 rounded bg-black/75 font-tc text-[11px] text-gray-300 border border-white/15">
              ARRI LOG-C4
            </span>

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1600&q=80"
                alt="Graded Film Look"
                className="absolute inset-0 w-full h-full object-cover filter contrast-[1.28] saturate-[1.35] sepia-[0.2]"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded bg-[#E8A598] text-[#120D16] font-tc font-bold text-[11px]">
                VELVET ROSE LUT
              </span>
            </div>

            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#E8A598] shadow-[0_0_15px_#E8A598]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#120D16] border-2 border-[#E8A598] text-[#E8A598] flex items-center justify-center shadow-xl">
                <Sliders className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        <div data-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-tc text-xs text-[#E8A598] tracking-[0.22em] uppercase mb-2 flex items-center gap-2">
              <Film className="w-4 h-4 text-[#FF6F61]" />
              <span>SELECTED REELS</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#F7F3F9]">
              Featured Cut Archive
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-lg font-tc text-xs tracking-wider transition-all ${
                  selectedCategory === tab.id
                    ? "bg-[#E8A598] text-[#120D16] font-bold shadow-lg shadow-[#E8A598]/20"
                    : "bg-[#1D1324] text-[#B8AEC2] border border-white/10 hover:text-[#F7F3F9]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div data-reveal className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="snap-start shrink-0 w-[85vw] sm:w-[46vw] lg:w-[31vw] group rounded-2xl plum-card plum-card-hover overflow-hidden transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => onSelectVideo(item)}
                  className="relative aspect-video overflow-hidden cursor-pointer bg-black"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191120] via-transparent to-black/30" />

                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#120D16]/85 border border-[#E8A598]/30 font-tc text-[10px] text-[#E8A598]">
                    {item.specs}
                  </div>

                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-[#120D16]/90 font-tc text-[11px] text-[#F7F3F9]">
                    {item.duration}
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 rounded-full bg-[#E8A598] text-[#120D16] flex items-center justify-center shadow-2xl">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="font-tc text-[11px] text-[#4FD1C5] tracking-widest mb-1">
                    {item.client}
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[#F7F3F9] group-hover:text-[#E8A598] transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-body text-xs text-[#B8AEC2] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-0.5 rounded bg-[#261930] font-tc text-[10px] text-[#D5CCE0]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => onOpenBriefcase(idx % 3)}
                  className="font-tc text-[11px] text-[#E8A598] hover:text-[#FF6F61] flex items-center gap-1 transition-colors"
                >
                  <span>DOSSIER</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
