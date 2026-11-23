"use client";

import { Briefcase, Play, X } from "lucide-react";
import { caseStudies } from "@/data/projects";
import type { ScreeningVideo } from "@/types/portfolio";

export default function DirectorsBriefcaseModal({
  activeIndex,
  setActiveIndex,
  onClose,
  onPlayCase,
}: {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  onClose: () => void;
  onPlayCase: (video: ScreeningVideo) => void;
}) {
  const current = caseStudies[activeIndex] ?? caseStudies[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
      <div className="w-full max-w-2xl rounded-3xl plum-card shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#221528] border-b border-[#E8A598]/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#E8A598] font-tc text-xs tracking-widest">
            <Briefcase className="w-4 h-4 text-[#FF6F61]" />
            <span>ZAIN ANWAR BRIEFCASE</span>
          </div>
          <button onClick={onClose} className="text-[#B8AEC2] hover:text-[#F7F3F9]" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 flex gap-2">
          {caseStudies.map((item, idx) => (
            <button
              key={item.code}
              onClick={() => setActiveIndex(idx)}
              className={`px-3.5 py-1.5 rounded-lg font-tc text-[11px] ${
                activeIndex === idx
                  ? "bg-[#E8A598] text-[#120D16] font-bold"
                  : "bg-[#1D1324] text-[#B8AEC2]"
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-5">
          <div>
            <div className="font-tc text-xs text-[#4FD1C5]">{current.code}</div>
            <h3 className="font-editorial text-2xl font-bold text-[#F7F3F9]">{current.title}</h3>
            <p className="font-tc text-[11px] text-[#B8AEC2] mt-1">{current.client}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#120D16] border border-white/10">
              <div className="font-tc text-[10px] text-[#E8A598] mb-1">CHALLENGE</div>
              <p className="font-body text-xs text-[#C8BFD4]">{current.challenge}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#120D16] border border-white/10">
              <div className="font-tc text-[10px] text-[#FF6F61] mb-1">SOLUTION</div>
              <p className="font-body text-xs text-[#C8BFD4]">{current.solution}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {current.metrics.map((metric) => (
              <span
                key={metric}
                className="px-3 py-1 rounded-lg bg-[#4FD1C5]/10 border border-[#4FD1C5]/30 font-tc text-xs text-[#4FD1C5]"
              >
                ✦ {metric}
              </span>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-between items-center">
            <button
              onClick={() => onPlayCase(current.video)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#E8A598] to-[#FF6F61] text-[#120D16] font-tc font-bold text-xs flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>PLAY CUT</span>
            </button>
            <button onClick={onClose} className="font-tc text-xs text-[#B8AEC2]">
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
