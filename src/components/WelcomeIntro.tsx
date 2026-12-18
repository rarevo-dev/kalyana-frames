"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { p } from "@/data/site";

const pics = ["couple-lights", "bride-red-lehenga", "haldi-fun", "henna-hands", "bride-south", "varmala-couple", "mandap-day", "bride-pink", "couple-palace", "mehendi-circle", "bride-jewels", "couple-flowers", "ritual-hands", "bride-closeup", "haldi-flowers", "couple-laughing"];

/** Point on a heart curve, t in [0, 2π). Returns x,y in roughly -1..1. */
function heart(t: number) {
  const x = 16 * Math.sin(t) ** 3;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: x / 17, y: -y / 17 };
}

const petalColors = ["#f2a20c", "#e8590c", "#f7c948", "#c92a2a", "#fab005"];

export function WelcomeIntro() {
  const router = useRouter();
  const [left, setLeft] = useState(15);

  // Photos placed around a heart outline; each flies in from far away.
  const tiles = useMemo(
    () =>
      pics.map((name, i) => {
        const { x, y } = heart(((i + 0.5) / pics.length) * Math.PI * 2);
        const ang = (i * 137.5 * Math.PI) / 180;
        return {
          name,
          x, y,
          r: ((i * 53) % 24) - 12,
          fx: `${Math.cos(ang) * 120}vw`,
          fy: `${Math.sin(ang) * 120}vh`,
          fr: `${((i * 97) % 180) - 90}deg`,
          delay: 1.2 + i * 0.12,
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

      {/* heart of photos */}
      <div className="absolute left-1/2 top-[37%] h-[min(88vw,58vh,560px)] w-[min(88vw,58vh,560px)] -translate-x-1/2 -translate-y-1/2">
        {tiles.map((t) => (
          <div
            key={t.name}
            className="fly-in absolute h-[20%] w-[16%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + t.x * 44}%`, top: `${48 + t.y * 44}%`, ["--fx" as string]: t.fx, ["--fy" as string]: t.fy, ["--fr" as string]: t.fr, ["--r" as string]: `${t.r}deg`, animationDelay: `${t.delay}s` }}
          >
            <div className="relative h-full w-full bg-white p-[5%] pb-[14%] shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
              <div className="relative h-full w-full overflow-hidden">
                <Image src={p(t.name)} alt="" fill sizes="120px" quality={60} className="object-cover" />
              </div>
            </div>
          </div>
        ))}

        {/* title in the middle of the heart */}
        </div>
      <div className="absolute inset-x-0 top-[70%] flex flex-col items-center px-6 text-center">
          <p className="rise label-caps text-gold" style={{ animationDelay: "3.4s" }}>शुभ विवाह · Welcome</p>
          <h1 className="rise title-serif mt-3 text-[clamp(30px,6.4vmin,60px)]" style={{ animationDelay: "3.7s" }}>
            Kalyana <span className="amp text-gold">&</span> Frames
          </h1>
          <p className="rise mt-3 text-[clamp(12px,2vmin,16px)] text-white/80" style={{ animationDelay: "4.1s" }}>Every ritual. Every tear. Every forever.</p>
        </div>

      {/* enter */}
      <div className="rise absolute inset-x-0 bottom-[4%] flex flex-col items-center gap-3" style={{ animationDelay: "4.6s" }}>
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
