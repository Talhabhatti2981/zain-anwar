import type { CaseStudy, Project } from "@/types/portfolio";

// Descriptive portfolio titles; no client relationship or campaign results implied.
export const projects: Project[] = [
  { id: 1, title: "Perspectives in Motion", category: "music", client: "Editorial motion study", duration: "00:18", specs: "Motion design / Landscape", thumbnail: "/images/project-1.jpg", description: "An editorial motion sequence built around portrait cards, depth and animated visual storytelling.", tools: ["Motion design", "Compositing"], videoUrl: "/videos/project-1.mp4" },
  { id: 2, title: "Polar — Brand in Motion", category: "commercials", client: "Brand motion study", duration: "00:11", specs: "Brand animation / Vertical", thumbnail: "/images/project-2.jpg", description: "A vertical brand animation exploring a playful penguin identity, bold shapes and a clean graphic presentation.", tools: ["Brand animation", "Vertical video"], videoUrl: "/videos/project-2.mp4" },
  { id: 3, title: "Type, Shape & Rhythm", category: "trailers", client: "Typographic motion study", duration: "00:14", specs: "Kinetic type / Vertical", thumbnail: "/images/project-3.jpg", description: "A short motion study pairing typography with soft geometric forms in a minimal vertical composition.", tools: ["Kinetic typography", "Motion design"], videoUrl: "/videos/project-3.mp4" },
  { id: 4, title: "A Little Expression", category: "trailers", client: "Social motion study", duration: "00:10", specs: "Social edit / Vertical", thumbnail: "/images/project-4.jpg", description: "An expressive short edit combining oversized graphics, characterful imagery and animated type for the small screen.", tools: ["Social video", "Graphic animation"], videoUrl: "/videos/project-4.mp4" },
  { id: 5, title: "History in Layers", category: "music", client: "Landscape video study", duration: "00:21", specs: "Video edit / Landscape", thumbnail: "/images/project-5.jpg", description: "An archival-style motion sequence using suspended portrait frames, textured layers and a glowing audio waveform.", tools: ["Video editing", "Visual storytelling"], videoUrl: "/videos/project-5.mp4" },
];

export const caseStudies: CaseStudy[] = projects.map(project => ({
  code: `PROJECT 0${project.id} / ${project.specs}`,
  title: project.title,
  client: "Selected portfolio work · Zain Anwar",
  challenge: "Creative focus: " + project.description,
  solution: "Explore the full sequence to see the timing, transitions and visual composition in context.",
  metrics: [project.duration + " runtime", ...project.tools],
  video: project,
}));
