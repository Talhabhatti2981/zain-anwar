"use client";

import { useState, type FormEvent } from "react";
import { Award, CheckCircle, Mail, Radio, Send } from "lucide-react";

const CONTACT_EMAIL = "mzainm77348@gmail.com";

export default function BookingSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const from = String(data.get("email") || "");
    const type = String(data.get("type") || "");
    const budget = String(data.get("budget") || "");
    const brief = String(data.get("brief") || "");
    const subject = encodeURIComponent(`Edit brief from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${from}\nProject: ${type}\nBudget: ${budget}\n\n${brief}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="booking" className="py-20 bg-[#120D16] border-t border-[#E8A598]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="font-tc text-xs text-[#4FD1C5] tracking-[0.22em] uppercase mb-2 flex items-center gap-2">
              <Radio className="w-4 h-4 animate-pulse" />
              <span>BOOKING OPEN</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#F7F3F9] mb-4 leading-tight">
              Start Your Next Edit
            </h2>
            <p className="font-body text-sm sm:text-base text-[#B8AEC2] mb-6">
              Book Zain Anwar for remote post-production via Frame.io C2C and Blackmagic Cloud.
            </p>

            <div className="space-y-3 font-tc text-xs text-[#F7F3F9]">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 hover:text-[#E8A598] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#E8A598] shrink-0" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4 text-[#FF6F61]" />
                <span>4K/8K • DOLBY VISION • AI VFX</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl plum-card shadow-2xl">
            {sent ? (
              <div className="py-12 text-center">
                <CheckCircle className="w-14 h-14 text-[#4FD1C5] mx-auto mb-3" />
                <h3 className="font-editorial text-2xl font-bold text-[#F7F3F9] mb-1">Brief Sent</h3>
                <p className="font-body text-sm text-[#B8AEC2]">Zain will reply within 12 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-tc text-[11px] text-[#E8A598] mb-1.5">NAME</label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Julian Mercer"
                      className="w-full bg-[#120D16] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F7F3F9] focus:outline-none focus:border-[#E8A598]"
                    />
                  </div>
                  <div>
                    <label className="block font-tc text-[11px] text-[#E8A598] mb-1.5">EMAIL</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="julian@studio.com"
                      className="w-full bg-[#120D16] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F7F3F9] focus:outline-none focus:border-[#E8A598]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-tc text-[11px] text-[#E8A598] mb-1.5">
                      PROJECT TYPE
                    </label>
                    <select
                      name="type"
                      className="w-full bg-[#120D16] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F7F3F9] focus:outline-none focus:border-[#E8A598]"
                    >
                      <option>Brand Commercial</option>
                      <option>Music Video</option>
                      <option>AI + VFX Film</option>
                      <option>DaVinci Color Grade</option>
                      <option>Trailer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-tc text-[11px] text-[#E8A598] mb-1.5">BUDGET</label>
                    <select
                      name="budget"
                      className="w-full bg-[#120D16] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F7F3F9] focus:outline-none focus:border-[#E8A598]"
                    >
                      <option>$2,500 – $5,000</option>
                      <option>$5,000 – $12,000</option>
                      <option>$12,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-tc text-[11px] text-[#E8A598] mb-1.5">
                    BRIEF & TIMELINE
                  </label>
                  <textarea
                    name="brief"
                    rows={3}
                    required
                    placeholder="Camera specs, runtime, references, and target date..."
                    className="w-full bg-[#120D16] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F7F3F9] focus:outline-none focus:border-[#E8A598]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#E8A598] to-[#FF6F61] text-[#120D16] font-tc font-bold text-xs tracking-[0.2em] uppercase shadow-xl flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>SEND BRIEF</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
