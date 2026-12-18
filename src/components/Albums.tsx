import Image from "next/image";
import { photos } from "@/data/site";

const srcs = photos.map((x) => x.src);
const pick = (start: number, n: number) => Array.from({ length: n }, (_, i) => srcs[(start + i) % srcs.length]);

/** Many small photos tiled inside a heart shape. */
export function HeartCollage({ size = "min(88vw, 560px)", start = 0 }: { size?: string; start?: number }) {
  const cells = pick(start, 36);
  return (
    <div className="relative mx-auto" style={{ width: size, aspectRatio: "100 / 92" }}>
      <div className="heart-mask absolute inset-0 grid grid-cols-6 grid-rows-6 gap-[3px] bg-gold/40">
        {cells.map((s, i) => (
          <div key={i} className="relative overflow-hidden">
            <Image src={s} alt="" fill sizes="110px" quality={60} className="object-cover transition duration-700 hover:scale-125" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** One big photo cut into a heart. */
export function HeartPhoto({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: "100 / 92" }}>
      <div className="heart-mask absolute inset-0">
        <Image src={src} alt="" fill sizes="(min-width:768px) 40vw, 90vw" quality={80} className="object-cover" />
      </div>
    </div>
  );
}

/** Polaroids pegged on two strings, each tilted a little. */
export function PolaroidWall({ start = 0 }: { start?: number }) {
  const rows = [pick(start, 6), pick(start + 6, 6)];
  return (
    <div className="wall-bg overflow-hidden py-10 md:py-14">
      {rows.map((row, r) => (
        <div key={r} className="relative px-4 pb-10 pt-6 md:px-10">
          <svg aria-hidden className="absolute inset-x-0 top-6 h-10 w-full" preserveAspectRatio="none" viewBox="0 0 100 10"><path d="M0 1 Q50 9 100 1" stroke="#8b6b4a" strokeWidth="0.25" fill="none" /></svg>
          <div className="no-scrollbar flex justify-between gap-5 overflow-x-auto pt-4 md:gap-8">
            {row.map((s, i) => {
              const rot = ((i * 7 + r * 5) % 13) - 6;
              const drop = [10, 22, 30, 30, 22, 10][i];
              return (
                <figure key={i} className="polaroid relative shrink-0 transition duration-500 hover:z-10 hover:rotate-0 hover:scale-110" style={{ transform: `rotate(${rot}deg)`, marginTop: drop, width: "clamp(130px, 14vw, 210px)" }}>
                  <span aria-hidden className="absolute -top-4 left-1/2 h-7 w-3 -translate-x-1/2 rounded-sm bg-[#c9a56b] shadow" />
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={s} alt="" fill sizes="210px" quality={60} className="object-cover" />
                  </div>
                  <figcaption className="amp absolute inset-x-0 bottom-2.5 text-center text-[15px] text-ink/70">{photos.find((x) => x.src === s)?.title}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/** A gallery wall of mixed frames: gold, arch, round, oval, heart and plain. */
export function FrameWall({ start = 0 }: { start?: number }) {
  const s = pick(start, 9);
  const item = "relative overflow-hidden";
  return (
    <div className="wall-bg px-4 py-14 md:px-10 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-6 md:grid-cols-4 md:gap-10">
        <div className="gold-frame md:row-span-2"><div className={`${item} aspect-[3/4]`}><Image src={s[0]} alt="" fill sizes="25vw" className="object-cover" /></div></div>
        <div className="border-[10px] border-white shadow-lg"><div className={`${item} arch aspect-[3/4]`}><Image src={s[1]} alt="" fill sizes="25vw" className="object-cover" /></div></div>
        <div className="mx-auto w-4/5 rounded-full border-[6px] border-gold p-1.5 shadow-lg"><div className={`${item} aspect-square rounded-full`}><Image src={s[2]} alt="" fill sizes="20vw" className="object-cover" /></div></div>
        <div className="gold-frame md:row-span-2"><div className={`${item} aspect-[3/4]`}><Image src={s[3]} alt="" fill sizes="25vw" className="object-cover" /></div></div>
        <HeartPhoto src={s[4]} className="drop-shadow-xl" />
        <div className="rounded-[50%] border-[8px] border-[#6d1f1f] p-1 shadow-lg"><div className={`${item} aspect-[4/5] rounded-[50%]`}><Image src={s[5]} alt="" fill sizes="25vw" className="object-cover" /></div></div>
        <div className="col-span-2 border-[14px] border-[#2b1d18] shadow-xl"><div className={`${item} aspect-[16/9]`}><Image src={s[6]} alt="" fill sizes="50vw" className="object-cover" /></div></div>
        <div className="polaroid rotate-3"><div className={`${item} aspect-square`}><Image src={s[7]} alt="" fill sizes="25vw" className="object-cover" /></div></div>
        <div className="border-[10px] border-white shadow-lg -rotate-2"><div className={`${item} arch aspect-[3/4]`}><Image src={s[8]} alt="" fill sizes="25vw" className="object-cover" /></div></div>
      </div>
    </div>
  );
}

/** Magazine-style bento collage. */
export function Collage({ start = 0 }: { start?: number }) {
  const s = pick(start, 7);
  const spans = ["col-span-2 row-span-2", "", "row-span-2", "", "col-span-2", "", ""];
  return (
    <div className="grid auto-rows-[120px] grid-cols-3 gap-2 md:auto-rows-[190px] md:grid-cols-5 md:gap-3">
      {s.map((src, i) => (
        <div key={i} className={`group relative overflow-hidden ${spans[i]}`}>
          <Image src={src} alt="" fill sizes="(min-width:768px) 40vw, 66vw" quality={80} className="object-cover transition duration-700 group-hover:scale-110" />
        </div>
      ))}
    </div>
  );
}

/** Horizontal film strip that scrolls on its own. */
export function FilmStrip({ start = 0 }: { start?: number }) {
  const s = pick(start, 10);
  return (
    <div className="film-strip overflow-hidden">
      <div className="marquee flex w-max gap-3">
        {[...s, ...s].map((src, i) => (
          <div key={i} className="relative h-[150px] w-[220px] shrink-0 overflow-hidden md:h-[200px] md:w-[300px]">
            <Image src={src} alt="" fill sizes="300px" quality={60} className="object-cover sepia-[.15]" />
          </div>
        ))}
      </div>
    </div>
  );
}
