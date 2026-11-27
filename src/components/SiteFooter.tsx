import { ArrowUpRight } from "lucide-react";
import { LogoLockup } from "@/components/Logo";

export default function SiteFooter() {
  return <footer className="site-footer"><div className="page-width footer-inner"><LogoLockup /><div><a href="mailto:mzainm77348@gmail.com">mzainm77348@gmail.com</a><p>© 2026 Zain Anwar</p></div><a href="#hero" className="button button-text">Back to top <ArrowUpRight aria-hidden="true" /></a></div></footer>;
}
