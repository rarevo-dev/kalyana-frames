import Link from "next/link";
import { Camera, Clapperboard, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Brand";
import { nav, studio } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-night text-white/75">
      <div className="site-container grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-[14px] leading-7">Candid photographs, cinematic films and heirloom albums for Indian weddings — told with colour, emotion and tradition.</p>
          <div className="mt-6 flex gap-3">
            {[Camera, Clapperboard].map((I, i) => (
              <a key={i} href="#" aria-label={i ? "YouTube" : "Instagram"} className="grid h-10 w-10 place-items-center border border-white/20 transition hover:border-gold hover:text-gold"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <p className="label-caps text-gold">Explore</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 text-[14px]">
            {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>)}
            <li><Link href="/about" className="hover:text-white">About</Link></li>
          </ul>
        </div>
        <div className="space-y-3 text-[14px]">
          <p className="label-caps text-gold">Say namaste</p>
          <p className="mt-5 flex gap-3"><Phone className="mt-0.5 h-4 w-4 text-gold" /><span className="font-num">{studio.phone}</span></p>
          <p className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 text-gold" />{studio.email}</p>
          <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-gold" />{studio.city}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-[12px] text-white/50">© 2026 Kalyana Frames · Photos from Unsplash (free licence)</div>
    </footer>
  );
}
