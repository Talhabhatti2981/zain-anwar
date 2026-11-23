export default function EditorialMarquee() {
  const items = [
    "COMMERCIAL EDITS",
    "DAVINCI RESOLVE DI",
    "RUNWAY GEN-4 & SORA",
    "SOUND DESIGN",
    "MUSIC VIDEOS",
    "FILM LUTS",
    "TRAILERS",
  ];

  return (
    <div className="border-y border-[#E8A598]/20 bg-[#191120] py-3.5 overflow-hidden">
      <div className="animate-marquee flex items-center space-x-10">
        {[...items, ...items].map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center space-x-10">
            <span className="font-tc text-xs tracking-[0.25em] text-[#C8BFD4] uppercase">
              {text}
            </span>
            <span className="text-[#FF6F61] text-xs">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
