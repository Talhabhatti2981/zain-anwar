"use client";

import { useState } from "react";

const stages = [
  { track: "V1", label: "Assembly", title: "Find the story", details: "Organize the footage, sync the sound and build a first cut around the narrative.", deliverable: "Assembly cut" },
  { track: "V2", label: "Pacing", title: "Set the rhythm", details: "Refine the timing, transitions and speed changes so each shot has a reason to be there.", deliverable: "Fine cut" },
  { track: "V3", label: "AI & compositing", title: "Build the visual details", details: "Shot cleanup, compositing and visual accents where the story needs them.", deliverable: "Visual effects pass" },
  { track: "A1", label: "Sound", title: "Give the picture its sound", details: "Layer dialogue, music and effects, then balance the mix against the cut.", deliverable: "Dialogue, music & effects" },
  { track: "DI", label: "Color & delivery", title: "Bring the sequence together", details: "Balance color across the shots and prepare the final film and social versions.", deliverable: "Final film & social versions" },
];

export default function TimelineWorkflowSection() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = stages[activeStage];
  return (
    <section id="timeline" className="process-section section-space" aria-labelledby="process-title">
      <div className="page-width">
        <div className="section-heading"><div><p className="eyebrow">02 / Process</p><h2 id="process-title">How a cut comes together</h2></div><p>From the first assembly<br />to the delivery folder</p></div>
        <div className="process-panel">
          <div className="process-header"><span>Editing sequence</span><span className="timecode">{String(activeStage + 1).padStart(2, "0")} / 05</span></div>
          <div className="process-layout">
            <div className="process-tracks" aria-label="Editing stages">{stages.map((item, index) => <button key={item.track} aria-pressed={activeStage === index} aria-controls="process-detail" onClick={() => setActiveStage(index)}><span className="track-id timecode">{item.track}</span><span>{item.label}</span><span className="track-segment" aria-hidden="true" /></button>)}</div>
            <div id="process-detail" className="process-detail" aria-live="polite"><p className="eyebrow">{stage.label}</p><h3>{stage.title}</h3><p>{stage.details}</p><div className="deliverable"><span>Output</span><strong>{stage.deliverable}</strong></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
