import Portfolio from "@/components/Portfolio";
import { projects } from "@/data/projects";

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Zain Anwar — Video Editing Portfolio",
  hasPart: projects.map(project => ({ "@type": "CreativeWork", name: project.title, description: project.description })),
  mainEntity: {
    "@type": "Person",
    name: "Zain Anwar",
    jobTitle: "Video Editor & Visual Storyteller",
    knowsAbout: ["Video editing", "Motion design", "Color grading", "Visual storytelling"],

  },
};

export default function Home() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema).replace(/</g, "\\u003c") }} /><Portfolio /></>;
}
