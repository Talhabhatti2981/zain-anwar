import type { CaseStudy, Project } from "@/types/portfolio";

const SHOWREEL = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";

export const projects: Project[] = [
  {
    id: 1,
    title: "NOCTURNE — PORSCHE TAYCAN",
    category: "commercials",
    client: "PORSCHE MOTORSPORT",
    duration: "00:58:12",
    specs: "RED V-RAPTOR 8K",
    thumbnail:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    description: "Rhythmic night spot with speed ramps and custom LUT.",
    tools: ["DaVinci Resolve", "After Effects"],
    videoUrl: SHOWREEL,
  },
  {
    id: 2,
    title: "SOLARIS — AI CINEMA REEL",
    category: "ai-vfx",
    client: "A24 LABS SHOWCASE",
    duration: "02:45:00",
    specs: "RUNWAY GEN-4 + VFX",
    thumbnail:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
    description: "Neural set extensions, 3D tracking, and film grain.",
    tools: ["Runway Gen-4", "ComfyUI"],
    videoUrl: SHOWREEL,
  },
  {
    id: 3,
    title: "VELVET ECHO — TOUR FILM",
    category: "music",
    client: "INTERSCOPE RECORDS",
    duration: "03:34:18",
    specs: "16MM + ARRI MINI",
    thumbnail:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80",
    description: "Beat-matched concert film with 16mm Kodak texture.",
    tools: ["Premiere Pro", "Topaz AI"],
    videoUrl: SHOWREEL,
  },
  {
    id: 4,
    title: "CHRONOS — HAUTE HORLOGERIE",
    category: "commercials",
    client: "AUDEMARS STUDIO",
    duration: "00:40:00",
    specs: "PHANTOM 1000FPS",
    thumbnail:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
    description: "High-speed macro watch edit with crisp foley mix.",
    tools: ["DaVinci Resolve", "Pro Tools"],
    videoUrl: SHOWREEL,
  },
  {
    id: 5,
    title: "APEX PREDATOR — TRAILER",
    category: "trailers",
    client: "CYBERWORKS",
    duration: "01:52:09",
    specs: "UE5.5 + 4K ATMOS",
    thumbnail:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
    description: "High-tension trailer cut with custom risers and titles.",
    tools: ["Premiere Pro", "After Effects"],
    videoUrl: SHOWREEL,
  },
  {
    id: 6,
    title: "NEBULA — AI FASHION EDIT",
    category: "ai-vfx",
    client: "VOGUE DIGITAL",
    duration: "01:10:22",
    specs: "SORA + DAVINCI DI",
    thumbnail:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    description: "AI motion synthesis paired with editorial pacing.",
    tools: ["Sora AI", "DaVinci Resolve"],
    videoUrl: SHOWREEL,
  },
];

export const caseStudies: CaseStudy[] = [
  {
    code: "CASE 01 // AUTO",
    title: "NOCTURNE — PORSCHE TAYCAN",
    client: "Porsche Motorsport",
    challenge: "Cut 4TB night footage into a 60s spot in 72 hours.",
    solution: "Rhythmic edit, Topaz denoise, and custom LUT.",
    metrics: ["+310% Recall", "14.2M Views"],
    video: {
      title: "NOCTURNE — PORSCHE TAYCAN",
      client: "PORSCHE MOTORSPORT",
      duration: "00:58:12",
      specs: "RED V-RAPTOR 8K",
      videoUrl: SHOWREEL,
      description: "Director's Cut by Zain Anwar.",
    },
  },
  {
    code: "CASE 02 // AI FILM",
    title: "SOLARIS — GENERATIVE AI FILM",
    client: "A24 Labs Showcase",
    challenge: "Build sci-fi sets without heavy CGI costs.",
    solution: "3D camera track + Runway Gen-4 + ComfyUI.",
    metrics: ["80% VFX Saved", "4K Master"],
    video: {
      title: "SOLARIS — GENERATIVE AI FILM",
      client: "A24 LABS SHOWCASE",
      duration: "02:45:00",
      specs: "RUNWAY GEN-4 + VFX",
      videoUrl: SHOWREEL,
      description: "VFX Cut by Zain Anwar.",
    },
  },
  {
    code: "CASE 03 // MUSIC",
    title: "VELVET ECHO — TOUR FILM",
    client: "Interscope Records",
    challenge: "Unify multi-cam arena shots with 16mm reels.",
    solution: "Beat-matched cut + 16mm film emulation.",
    metrics: ["22M Views", "#1 Trending"],
    video: {
      title: "VELVET ECHO — TOUR FILM",
      client: "INTERSCOPE RECORDS",
      duration: "03:34:18",
      specs: "16MM + ARRI MINI",
      videoUrl: SHOWREEL,
      description: "Tour Cut by Zain Anwar.",
    },
  },
];
