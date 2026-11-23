"use client";

import { useState } from "react";
import { Scissors } from "lucide-react";

const stages = [
  {
    tc: "00:00:00:00",
    track: "V1 • ASSEMBLY",
    title: "Sync & Narrative Cut",
    details: "Timecode sync, proxy prep, and story structure.",
    deliverable: "Assembly Cut",
  },
  {
    tc: "00:15:00:00",
    track: "V2 • PACING",
    title: "Rhythm & Speed Ramps",
    details: "J/L cuts, optical flow ramps, and retention polish.",
    deliverable: "Fine Cut v2",
  },
  {
    tc: "00:30:00:00",
    track: "V3 • AI & VFX",
    title: "Generative AI & Compositing",
    details: "Gen-4 shot extensions, cleanup, and 8K upscaling.",
    deliverable: "16-Bit VFX Plates",
  },
  {
    tc: "00:45:00:00",
    track: "A1-A8 • SOUND",
    title: "Foley, Risers & Mix",
    details: "Tactile sound design and broadcast loudness mix.",
    deliverable: "DX / MX / SFX Stems",
  },
  {
    tc: "01:00:00:00",
    track: "DI • COLOR",
    title: "Film Grade & Delivery",
    details: "ACES color balance, halation, and master exports.",
    deliverable: "4K Master + 9:16",
  },
];

export default function TimelineWorkflowSection() {
  const [activeStage, setActiveStage] = useState(2);
  const stage = stages[activeStage];

  return (
    <section id="timeline" className="py-20 bg-[#181020] border-y border-[#E8A598]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="max-w-2xl mb-10">
          <div className="font-tc text-xs text-[#FF6F61] tracking-[0.22em] uppercase mb-2 flex items-center gap-2">
            <Scissors className="w-4 h-4" />
            <span>NLE WORKFLOW</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#F7F3F9]">
            Post-Production Pipeline
          </h2>
        </div>

        <div data-reveal className="rounded-3xl plum-card p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5 font-tc text-[11px] text-[#B8AEC2]">
            <span>SEQ: ZAIN_ANWAR_V5</span>
            <span className="text-[#4FD1C5]">TC {stage.tc}</span>
          </div>

          <div className="space-y-2.5 mb-7">
            {stages.map((st, idx) => {
              const isSelected = activeStage === idx;
              return (
                <div
                  key={st.track}
                  onClick={() => setActiveStage(idx)}
                  className={`cursor-pointer rounded-xl p-3.5 transition-all border flex items-center justify-between gap-2 ${
                    isSelected
                      ? "bg-gradient-to-r from-[#E8A598]/20 via-[#FF6F61]/15 to-transparent border-[#E8A598]"
                      : "bg-[#130D18] border-white/5 hover:border-white/20"
                  }`}
                  style={{ marginLeft: `${idx * 2.5}%` }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isSelected ? "bg-[#4FD1C5] animate-ping" : "bg-[#E8A598]/50"
                      }`}
                    />
                    <span className="font-tc text-xs font-bold text-[#E8A598]">{st.track}</span>
                  </div>
                  <span className="font-tc text-[11px] text-[#B8AEC2]">{st.tc}</span>
                </div>
              );
            })}
          </div>

          <div className="p-5 rounded-2xl bg-[#120D16] border border-[#E8A598]/25 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="font-tc text-xs text-[#FF6F61] mb-1">
                0{activeStage + 1} // {stage.track}
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#F7F3F9] mb-1">
                {stage.title}
              </h3>
              <p className="font-body text-sm text-[#B8AEC2]">{stage.details}</p>
            </div>
            <div className="shrink-0 p-4 rounded-xl bg-[#1D1324] border border-white/10">
              <div className="font-tc text-[10px] text-[#4FD1C5] uppercase mb-0.5">DELIVERABLE</div>
              <div className="font-tc text-xs font-bold text-[#E8A598]">{stage.deliverable}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
