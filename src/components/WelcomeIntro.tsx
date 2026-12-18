"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { p, photos } from "@/data/site";

const all = photos.map((x) => x.src.replace("/photos/", "").replace(".webp", ""));

const pics = ["couple-lights", "bride-red-lehenga", "haldi-fun", "henna-hands", "bride-south", "varmala-couple", "mandap-day", "bride-pink", "couple-palace", "mehendi-circle", "bride-jewels", "couple-flowers", "ritual-hands", "bride-closeup", "haldi-flowers", "couple-laughing"];

const petalColors = ["#f2a20c", "#e8590c", "#f7c948", "#c92a2a", "#fab005"];

export function WelcomeIntro() {
  const router = useRouter();
  const [left, setLeft] = useState(15);

  // Photos placed around a heart outline; each flies in from far away.
  const tiles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => {
        const col = i % 8, row = Math.floor(i / 8);
        const dx = col - 3.5, dy = row - 2;
        const dist = Math.hypot(dx, dy);
        return {
          key: i,
          name: all[(i * 11) % all.length],
          fx: `${dx * 40}px`,
          fy: `${dy * 40}px`,
          fr: `${((i * 37) % 40) - 20}deg`,
          delay: 1.3 + dist * 0.28 + (i % 3) * 0.05,
        };
      }),
    [],
  );

  const petals = useMemo(
    () => Array.from({ length: 26 }, (_, i) => ({ left: `${(i * 37) % 100}%`, dur: 7 + ((i * 13) % 7), delay: (i * 0.7) % 9, color: petalColors[i % petalColors.length], scale: 0.7 + ((i * 7) % 6) / 10 })),
    [],
  );

  // Auto-enter the site once the intro has played.
  useEffect(() => {
    router.prefetch("/home");
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [router]);
  useEffect(() => {
    if (left <= 0) router.push("/home");
  }, [left, router]);

  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[radial-gradient(ellipse_at_center,#4a1a17_0%,#2a0f0d_55%,#140807_100%)] text-white">
      {/* mandala rings */}
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[140vmin] w-[140vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[100vmin] w-[100vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/15" />

      {/* petals */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {petals.map((pt, i) => (
          <span key={i} className="petal" style={{ left: pt.left, background: pt.color, animationDuration: `${pt.dur}s`, animationDelay: `${pt.delay}s`, scale: String(pt.scale) }} />
        ))}
      </div>

      {/* big heart fully covered with tall photos */}
      <div className="absolute left-1/2 top-[38%] w-[min(94vw,64vh,700px)] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_28px_rgba(196,151,63,0.45)]" style={{ aspectRatio: "100 / 92" }}>
        <div className="heart-mask absolute inset-0 grid grid-cols-8 grid-rows-5 gap-[3px] bg-gold">
          {tiles.map((t) => (
            <div
              key={t.key}
              className="fly-in relative overflow-hidden"
              style={{ ["--fx" as string]: t.fx, ["--fy" as string]: t.fy, ["--fr" as string]: t.fr, ["--r" as string]: "0deg", animationDelay: `${t.delay}s` }}
            >
              <Image src={p(t.name)} alt="" fill sizes="(min-width:768px) 110px, 14vw" quality={60} className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 top-[71%] flex flex-col items-center px-6 text-center">
          <p className="rise label-caps text-gold" style={{ animationDelay: "3.2s" }}>शुभ विवाह · Welcome</p>
          <h1 className="rise title-serif mt-3 text-[clamp(30px,6.4vmin,60px)]" style={{ animationDelay: "3.5s" }}>
            Kalyana <span className="amp text-gold">&</span> Frames
          </h1>
          <p className="rise mt-3 text-[clamp(12px,2vmin,16px)] text-white/80" style={{ animationDelay: "3.9s" }}>Every ritual. Every tear. Every forever.</p>
        </div>

      {/* enter */}
      <div className="rise absolute inset-x-0 bottom-[3%] flex flex-col items-center gap-3" style={{ animationDelay: "4.6s" }}>
        <Link href="/home" className="glow-pulse label-caps inline-flex h-12 items-center gap-2 rounded-full bg-gold px-9 text-night transition hover:bg-[#d8ae59]">
          Enter the celebration
        </Link>
        <p className="text-[12px] text-white/55">Opening automatically in <span className="font-num">{Math.max(left, 0)}</span>s</p>
      </div>

      {/* opening curtains */}
      <div aria-hidden className="curtain-l absolute inset-y-0 left-0 z-20 w-1/2 bg-[repeating-linear-gradient(90deg,#6d1f1f_0_38px,#5a1818_38px_76px)] shadow-[inset_-30px_0_60px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-b from-gold via-[#f3dc9c] to-gold" />
      </div>
      <div aria-hidden className="curtain-r absolute inset-y-0 right-0 z-20 w-1/2 bg-[repeating-linear-gradient(90deg,#5a1818_0_38px,#6d1f1f_38px_76px)] shadow-[inset_30px_0_60px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-b from-gold via-[#f3dc9c] to-gold" />
      </div>
    </section>
  );
}
