import { LinkedinIcon, TwitterIcon } from "@/components/BrandIcons";
import { LogoLockup } from "@/components/Logo";

export default function SiteFooter() {
  return (
    <footer className="bg-[#0D0911] border-t border-[#E8A598]/15 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <LogoLockup markClassName="h-8 w-8" wordClassName="text-sm" />

        <div className="flex flex-col items-center gap-1">
          <a
            href="mailto:mzainm77348@gmail.com"
            className="font-tc text-[11px] text-[#E8A598] hover:text-[#F7F3F9] transition-colors"
          >
            mzainm77348@gmail.com
          </a>
          <div className="font-tc text-[11px] text-[#B8AEC2]">© 2026 ZAIN ANWAR</div>
        </div>

        <div className="flex items-center gap-4 text-[#B8AEC2]">
          <a href="#hero" className="hover:text-[#E8A598]" aria-label="Twitter">
            <TwitterIcon className="w-5 h-5" />
          </a>
          <a href="#hero" className="hover:text-[#E8A598]" aria-label="LinkedIn">
            <LinkedinIcon className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
