"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { HeartWall } from "./Albums";



const petalColors = ["#f2a20c", "#e8590c", "#f7c948", "#c92a2a", "#fab005"];

export function WelcomeIntro() {
  const router = useRouter();
  const [left, setLeft] = useState(15);

  // Photos placed around a heart outline; each flies in from far away.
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
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden wall-bg text-ink">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(90,60,40,0.18)_100%)]" />

      {/* petals */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {petals.map((pt, i) => (
          <span key={i} className="petal" style={{ left: pt.left, background: pt.color, animationDuration: `${pt.dur}s`, animationDelay: `${pt.delay}s`, scale: String(pt.scale) }} />
        ))}
      </div>

      {/* heart of whole photo prints stuck on the wall */}
      <div className="absolute left-1/2 top-[37%] -translate-x-1/2 -translate-y-1/2">
        <HeartWall width="min(94vw, 72vh, 760px)" animate baseDelay={1.4} />
      </div>

      <div className="absolute inset-x-0 top-[73%] flex flex-col items-center px-6 text-center">
          <p className="rise label-caps text-brand" style={{ animationDelay: "3.2s" }}>शुभ विवाह · Welcome</p>
          <h1 className="rise title-serif mt-3 text-[clamp(30px,6.4vmin,60px)]" style={{ animationDelay: "3.5s" }}>
            Kalyana <span className="amp text-gold">&</span> Frames
          </h1>
          <p className="rise mt-3 text-[clamp(12px,2vmin,16px)] text-muted" style={{ animationDelay: "3.9s" }}>Every ritual. Every tear. Every forever.</p>
        </div>

      {/* enter */}
      <div className="rise absolute inset-x-0 bottom-[3%] flex flex-col items-center gap-3" style={{ animationDelay: "4.6s" }}>
        <Link href="/home" className="glow-pulse label-caps inline-flex h-12 items-center gap-2 rounded-full bg-brand px-9 text-white transition hover:bg-brand-dark">
          Enter the celebration
        </Link>
        <p className="text-[12px] text-muted">Opening automatically in <span className="font-num">{Math.max(left, 0)}</span>s</p>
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
