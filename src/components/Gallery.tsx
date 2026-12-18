"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cats, photos } from "@/data/site";

export function Gallery() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = cat === "All" ? photos : photos.filter((x) => x.cat === cat);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, step]);

  return (
    <>
      <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`label-caps shrink-0 border px-5 py-2.5 transition ${c === cat ? "border-brand bg-brand text-white" : "border-line bg-panel text-ink/70 hover:border-brand hover:text-brand"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {list.map((ph, i) => (
          <button key={ph.src} onClick={() => setOpen(i)} className="group relative mb-3 block w-full overflow-hidden md:mb-4">
            <div className={`relative w-full ${ph.tall ? "aspect-[2/3]" : "aspect-[3/2]"}`}>
              <Image src={ph.src} alt={ph.title} fill sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw" quality={80} className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition group-hover:opacity-100">
              <div className="text-left text-white"><p className="label-caps text-gold">{ph.cat}</p><p className="amp text-[18px]">{ph.title}</p></div>
            </div>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4" onClick={() => setOpen(null)} role="dialog" aria-label="Photo viewer">
          <button className="absolute right-4 top-4 text-white" aria-label="Close"><X className="h-8 w-8" /></button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 text-white/80 hover:text-white md:left-6" aria-label="Previous"><ChevronLeft className="h-10 w-10" /></button>
          <div className="relative h-[82vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={list[open].src} alt={list[open].title} fill sizes="100vw" quality={90} className="object-contain" />
          </div>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 text-white/80 hover:text-white md:right-6" aria-label="Next"><ChevronRight className="h-10 w-10" /></button>
          <p className="amp absolute bottom-5 text-[18px] text-white/85">{list[open].title} <span className="font-num text-[12px] text-white/50">· {open + 1}/{list.length}</span></p>
        </div>
      )}
    </>
  );
}
