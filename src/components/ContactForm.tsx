"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="frame p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
        <p className="title-serif mt-4 text-[24px]">Dhanyavaad!</p>
        <p className="mt-2 text-[14px] text-muted">This is a demo, so nothing was sent. In the real site we'd reply within a day.</p>
      </div>
    );
  const f = "h-12 w-full border border-line bg-panel px-4 text-[14px] outline-none focus:border-brand";
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="frame grid gap-4 p-6 md:grid-cols-2 md:p-8">
      <label className="grid gap-1.5 text-[13px] font-semibold">Your name<input required className={f} /></label>
      <label className="grid gap-1.5 text-[13px] font-semibold">Phone / WhatsApp<input required inputMode="tel" className={f} /></label>
      <label className="grid gap-1.5 text-[13px] font-semibold">Wedding date<input type="date" className={f} /></label>
      <label className="grid gap-1.5 text-[13px] font-semibold">City / venue<input className={f} /></label>
      <label className="grid gap-1.5 text-[13px] font-semibold md:col-span-2">What do you need?
        <select className={f}><option>Photos + film</option><option>Photos only</option><option>Film only</option><option>Pre-wedding shoot</option></select>
      </label>
      <label className="grid gap-1.5 text-[13px] font-semibold md:col-span-2">Tell us about your wedding<textarea rows={4} className="w-full border border-line bg-panel p-4 text-[14px] outline-none focus:border-brand" /></label>
      <button className="label-caps h-12 bg-brand text-white transition hover:bg-brand-dark md:col-span-2">Check availability</button>
    </form>
  );
}
