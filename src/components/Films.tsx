"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import { films } from "@/data/site";

/** Film cards; "Play" opens a cinematic preview of the film's frames (demo — real films plug in later). */
export function FilmGrid({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    if (open === null) return;
    setFrame(0);
    const t = setInterval(() => setFrame((f) => f + 1), 2600);
    return () => clearInterval(t);
  }, [open]);
  const list = limit ? films.slice(0, limit) : films;
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((f, i) => (
          <button key={f.title} onClick={() => setOpen(i)} className="group text-left">
            <div className="relative aspect-video overflow-hidden bg-night">
              <Image src={f.poster} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" quality={80} className="object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white/80 bg-black/30 text-white backdrop-blur transition group-hover:scale-110 group-hover:bg-brand"><Play className="ml-1 h-6 w-6 fill-white" /></span>
              <span className="font-num absolute bottom-3 right-3 bg-black/60 px-2 py-0.5 text-[12px] text-white">{f.length}</span>
            </div>
            <p className="title-serif mt-4 text-[18px] text-ink group-hover:text-brand">{f.title}</p>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black p-4" onClick={() => setOpen(null)} role="dialog" aria-label="Film preview">
          <button className="absolute right-4 top-4 z-10 text-white" aria-label="Close"><X className="h-8 w-8" /></button>
          <div className="relative aspect-video w-full max-w-5xl overflow-hidden">
            {list[open].frames.map((src, k) => (
              <Image key={src} src={src} alt="" fill sizes="100vw" quality={90} className={`object-cover transition-opacity duration-1000 ${frame % list[open].frames.length === k ? "kenburns opacity-100" : "opacity-0"}`} />
            ))}
            <div className="absolute inset-x-0 top-0 h-[10%] bg-black" />
            <div className="absolute inset-x-0 bottom-0 flex h-[10%] items-center justify-center bg-black">
              <p className="amp text-[15px] text-white/85 md:text-[20px]">{list[open].title}</p>
            </div>
          </div>
          <p className="absolute bottom-5 text-[12px] text-white/50">Film preview · full films are shared with each couple privately</p>
        </div>
      )}
    </>
  );
}
