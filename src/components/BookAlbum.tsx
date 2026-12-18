"use client";
import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { photos } from "@/data/site";

/** An open wedding album: two pages side by side, turn with the arrows. */
export function BookAlbum() {
  const spreads = Array.from({ length: 6 }, (_, i) => [photos[i * 2], photos[i * 2 + 1]]);
  const [i, setI] = useState(0);
  const [turn, setTurn] = useState(0);
  const go = (d: number) => {
    setTurn(d);
    setTimeout(() => { setI((v) => (v + d + spreads.length) % spreads.length); setTurn(0); }, 350);
  };
  const [l, r] = spreads[i];
  return (
    <div className="mx-auto max-w-5xl">
      <div className="relative rounded-md bg-[#6d1f1f] p-3 shadow-[0_30px_60px_rgba(31,21,18,0.35)] md:p-5" style={{ perspective: 1600 }}>
        <div className={`grid grid-cols-2 gap-0 bg-[#fbf6ee] transition-transform duration-300 ${turn ? "scale-[0.98] opacity-80" : ""}`}>
          {[l, r].map((ph, k) => (
            <div key={ph.src + k} className={`relative p-4 md:p-8 ${k === 0 ? "border-r border-[#e4d6c3] shadow-[inset_-18px_0_24px_-18px_rgba(0,0,0,0.25)]" : "shadow-[inset_18px_0_24px_-18px_rgba(0,0,0,0.25)]"}`}>
              <div className="relative aspect-[3/4] overflow-hidden border border-[#e4d6c3]">
                <Image src={ph.src} alt={ph.title} fill sizes="(min-width:768px) 40vw, 45vw" quality={80} className="object-cover" />
              </div>
              <p className="amp mt-3 text-center text-[16px] text-ink/70 md:text-[20px]">{ph.title}</p>
              <p className="font-num text-center text-[11px] text-muted">{i * 2 + k + 1}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-5">
        <button onClick={() => go(-1)} aria-label="Previous pages" className="grid h-11 w-11 place-items-center border border-brand text-brand transition hover:bg-brand hover:text-white"><ChevronLeft className="h-5 w-5" /></button>
        <span className="font-num text-[13px] text-muted">{i + 1} / {spreads.length}</span>
        <button onClick={() => go(1)} aria-label="Next pages" className="grid h-11 w-11 place-items-center border border-brand text-brand transition hover:bg-brand hover:text-white"><ChevronRight className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
