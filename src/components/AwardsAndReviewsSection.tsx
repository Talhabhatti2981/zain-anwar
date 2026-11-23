import { Star } from "lucide-react";

const stats = [
  { num: "420+", label: "FILMS & SPOTS" },
  { num: "85M+", label: "CAMPAIGN VIEWS" },
  { num: "14x", label: "FESTIVAL HONORS" },
  { num: "99.4%", label: "ON-TIME MASTERS" },
];

const reviews = [
  {
    quote: "Sharp pacing and rich Resolve color grading that elevated our launch film.",
    author: "ELENA ROSTOVA",
    role: "MONOLITH PARIS",
  },
  {
    quote: "Gen-4 extensions blended seamlessly with 8K footage on a tight schedule.",
    author: "MARCUS STERLING",
    role: "APEX AUTOMOTIVE",
  },
  {
    quote: "Fast turnarounds, clean stems, and strong audience retention.",
    author: "DEVON BROOKS",
    role: "HORIZON ORIGINALS",
  },
];

export default function AwardsAndReviewsSection() {
  return (
    <section className="py-20 bg-[#181020] border-t border-[#E8A598]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {stats.map((stat) => (
            <div key={stat.label} className="p-6 rounded-2xl plum-card text-center">
              <div className="font-editorial text-3xl sm:text-5xl font-black text-[#E8A598] mb-1.5">
                {stat.num}
              </div>
              <div className="font-tc text-[11px] tracking-widest text-[#B8AEC2]">{stat.label}</div>
            </div>
          ))}
        </div>

        <div data-reveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div key={rev.author} className="p-6 rounded-2xl plum-card flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-[#E8A598] mb-3">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-body text-sm text-[#E5DFEC] italic mb-5">“{rev.quote}”</p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <div className="font-tc text-xs font-bold text-[#F7F3F9]">{rev.author}</div>
                <div className="font-tc text-[10px] text-[#4FD1C5] tracking-wider">{rev.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
