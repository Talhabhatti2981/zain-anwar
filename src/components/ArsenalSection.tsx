import {
  Aperture,
  Briefcase,
  Compass,
  Cpu,
  Layers,
  Scissors,
  Sparkles,
  Volume2,
  Wand2,
  type LucideIcon,
} from "lucide-react";

const arsenal: {
  name: string;
  role: string;
  pct: number;
  badge: string;
  icon: LucideIcon;
}[] = [
  { name: "DaVinci Resolve 19", role: "Color & Fusion", pct: 99, badge: "DI", icon: Aperture },
  { name: "Premiere Pro", role: "Fast Narrative NLE", pct: 97, badge: "NLE", icon: Scissors },
  { name: "After Effects", role: "Motion & Tracking", pct: 95, badge: "VFX", icon: Sparkles },
  { name: "Runway Gen-4", role: "AI Video & Motion", pct: 94, badge: "AI", icon: Wand2 },
  { name: "OpenAI Sora / Kling", role: "Generative B-Roll", pct: 91, badge: "AI", icon: Cpu },
  { name: "Topaz Video AI", role: "8K Upscale & Retime", pct: 93, badge: "AI", icon: Layers },
  { name: "ComfyUI", role: "Node AI Pipelines", pct: 89, badge: "AI", icon: Compass },
  { name: "Pro Tools", role: "Sound & Mastering", pct: 92, badge: "SFX", icon: Volume2 },
];

export default function ArsenalSection({
  onOpenBriefcase,
}: {
  onOpenBriefcase: (index: number) => void;
}) {
  return (
    <section id="arsenal" className="py-20 bg-[#120D16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="mb-14 p-6 sm:p-8 rounded-3xl plum-card flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div>
            <div className="font-tc text-xs text-[#4FD1C5] tracking-widest uppercase mb-1 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#E8A598]" />
              <span>CASE STUDY VAULT</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F7F3F9]">
              Zain Anwar — Production Dossiers
            </h3>
          </div>
          <button
            onClick={() => onOpenBriefcase(0)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#E8A598] to-[#FF6F61] text-[#120D16] font-tc font-bold text-xs tracking-wider uppercase shrink-0"
          >
            INSPECT CASE STUDIES
          </button>
        </div>

        <div data-reveal className="mb-10">
          <div className="font-tc text-xs text-[#E8A598] tracking-[0.22em] uppercase mb-2">
            TOOLS & AI STACK
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#F7F3F9]">
            2026 Edit Arsenal
          </h2>
        </div>

        <div data-reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {arsenal.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                className="p-5 rounded-2xl plum-card plum-card-hover transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#24172E] border border-[#E8A598]/30 flex items-center justify-center text-[#E8A598] group-hover:text-[#4FD1C5] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-tc text-[10px] px-2.5 py-0.5 rounded bg-[#4FD1C5]/15 text-[#4FD1C5] border border-[#4FD1C5]/30 font-bold">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="font-body font-bold text-base text-[#F7F3F9] mb-0.5">{tool.name}</h3>
                <p className="font-body text-xs text-[#B8AEC2] mb-4">{tool.role}</p>

                <div className="flex items-center justify-between font-tc text-[11px] mb-1">
                  <span className="text-[#B8AEC2]">LEVEL</span>
                  <span className="text-[#E8A598] font-bold">{tool.pct}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#261830] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#E8A598] via-[#FF6F61] to-[#4FD1C5] rounded-full"
                    style={{ width: `${tool.pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
