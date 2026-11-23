export type ScreeningVideo = {
  title: string;
  client: string;
  duration: string;
  specs: string;
  videoUrl: string;
  description: string;
};

export type ProjectCategory = "commercials" | "ai-vfx" | "music" | "trailers";

export type Project = ScreeningVideo & {
  id: number;
  category: ProjectCategory;
  thumbnail: string;
  tools: string[];
};

export type CaseStudy = {
  code: string;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  metrics: string[];
  video: ScreeningVideo;
};
