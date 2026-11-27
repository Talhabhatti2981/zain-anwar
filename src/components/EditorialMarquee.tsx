export default function EditorialMarquee() {
  return (
    <div className="capability-strip">
      <div className="page-width capability-inner"><p>Independent creative · Remote collaboration</p><ul aria-label="Editing capabilities">{["Video editing", "Motion design", "Color & finishing", "Sound design"].map(item => <li key={item}>{item}</li>)}</ul></div>
    </div>
  );
}
