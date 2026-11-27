"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { ScreeningVideo } from "@/types/portfolio";

export default function ScreeningModal({ video, onClose }: { video: ScreeningVideo; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    element?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { element?.close(); document.body.style.overflow = overflow; previousFocus?.focus(); };
  }, []);
  return (
    <dialog ref={dialog} onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }} className="screening-dialog" aria-labelledby="screening-title">
      <div className="screening-header"><div><p className="eyebrow">Now screening / {video.duration}</p><h2 id="screening-title">{video.title}</h2></div><button className="icon-button" autoFocus onClick={onClose} aria-label="Close video"><X aria-hidden="true" /></button></div>
      <video key={video.videoUrl} controls autoPlay playsInline preload="metadata" className="screening-video"><source src={video.videoUrl} type="video/mp4" />Your browser cannot play this video. <a href={video.videoUrl}>Open the video</a>.</video>
      <p className="screening-description">{video.description}</p>
    </dialog>
  );
}
