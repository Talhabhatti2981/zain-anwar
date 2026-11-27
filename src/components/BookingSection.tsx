"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";

const CONTACT_EMAIL = "mzainm77348@gmail.com";

export default function BookingSection() {
  const [draftOpened, setDraftOpened] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const subject = encodeURIComponent(`Edit brief from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${data.get("email")}\nProject: ${data.get("type")}\nBudget: ${data.get("budget")}\n\n${data.get("brief")}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };
  return (
    <section id="booking" className="booking-section section-space page-width" aria-labelledby="booking-title">
      <div className="booking-copy"><p className="eyebrow">04 / Contact</p><h2 id="booking-title">What are you<br />working on?</h2><p>Send me a little about the footage, where the film will live and when you need it. We can take it from there.</p><a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}><Mail aria-hidden="true" />{CONTACT_EMAIL}</a></div>
      <form onSubmit={handleSubmit} className="brief-form">
        <div className="form-row"><div className="form-field"><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" required placeholder="Your name" /></div><div className="form-field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></div></div>
        <div className="form-row"><div className="form-field"><label htmlFor="type">Project type</label><select id="type" name="type"><option>Brand commercial</option><option>Music video</option><option>AI + VFX film</option><option>Color grade</option><option>Trailer</option></select></div><div className="form-field"><label htmlFor="budget">Budget</label><select id="budget" name="budget"><option>$2,500 – $5,000</option><option>$5,000 – $12,000</option><option>$12,000+</option></select></div></div>
        <div className="form-field"><label htmlFor="brief">Brief & timeline</label><textarea id="brief" name="brief" rows={4} required placeholder="Your footage, references and target date" /></div>
        <div className="form-footer"><p>Opens your email app with the brief attached as text</p><button type="submit" className="button button-primary">Prepare email <ArrowUpRight aria-hidden="true" /></button></div>
        {draftOpened && <p className="form-confirmation" role="status"><Check aria-hidden="true" />Email draft requested — send it in your email app to share the brief</p>}
      </form>
    </section>
  );
}
