"use client";

import { useEffect, useRef } from "react";
import { Play, X } from "lucide-react";
import { projects } from "@/data/projects";
import type { ScreeningVideo } from "@/types/portfolio";

export default function DirectorsBriefcaseModal({ activeIndex, setActiveIndex, onClose, onPlayCase }: {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  onClose: () => void;
  onPlayCase: (video: ScreeningVideo) => void;
}) {
  const project = projects[activeIndex] ?? projects[0];
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => { element?.close(); document.body.style.overflow = overflow; previousFocus?.focus(); };
  }, []);
  return (
    <dialog ref={dialog} onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }} className="screening-dialog project-dialog" aria-labelledby="project-title">
      <div className="screening-header"><p className="eyebrow">Project notes</p><button className="icon-button" onClick={onClose} aria-label="Close project notes"><X aria-hidden="true" /></button></div>
      <div className="project-pagination" aria-label="Choose a project">{projects.map((item, index) => <button key={item.id} aria-label={item.title} aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)} className="timecode">{String(item.id).padStart(2, "0")}</button>)}</div>
      <div className="project-dialog-content"><p className="eyebrow">{project.specs}</p><h2 id="project-title">{project.title}</h2><p>{project.description}</p><dl className="project-facts"><div><dt>Runtime</dt><dd className="timecode">{project.duration}</dd></div><div><dt>Focus</dt><dd>{project.tools.join(" · ")}</dd></div></dl><div className="project-viewing-note"><h3>In the edit</h3><p>Watch the full sequence to see the timing, transitions and visual composition in context</p></div><button className="button button-primary" onClick={() => onPlayCase(project)}><Play aria-hidden="true" fill="currentColor" />Watch film</button></div>
    </dialog>
  );
}
