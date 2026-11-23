import { X } from "lucide-react";
import type { ScreeningVideo } from "@/types/portfolio";

export default function ScreeningModal({
  video,
  onClose,
}: {
  video: ScreeningVideo;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/92 backdrop-blur-xl">
      <div className="w-full max-w-4xl rounded-3xl plum-card overflow-hidden shadow-2xl">
        <div className="px-6 py-4 bg-[#221528] border-b border-[#E8A598]/20 flex items-center justify-between">
          <div>
            <div className="font-tc text-[10px] text-[#4FD1C5] tracking-widest">
              {video.specs || "SCREENING"}
            </div>
            <h3 className="font-editorial text-base sm:text-lg font-bold text-[#F7F3F9]">
              {video.title}
            </h3>
          </div>
          <button onClick={onClose} className="text-[#B8AEC2] hover:text-[#F7F3F9]" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            src={video.videoUrl}
            title={video.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="p-5 bg-[#181020] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body text-xs sm:text-sm text-[#C8BFD4]">{video.description}</p>
          <button
            onClick={onClose}
            className="shrink-0 px-5 py-2 rounded-lg bg-[#E8A598] text-[#120D16] font-tc font-bold text-xs"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
