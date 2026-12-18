import Link from "next/link";

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/home" className={`inline-flex flex-col leading-none ${className}`} aria-label="Kalyana Frames home">
      <span className={`font-display text-[22px] font-bold uppercase tracking-[0.06em] md:text-[26px] ${light ? "text-white" : "text-ink"}`}>
        Kalyana<span className="amp mx-0.5 text-gold">&</span>Frames
      </span>
      <span className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.32em] ${light ? "text-white/75" : "text-muted"}`}>Photography · Films</span>
    </Link>
  );
}
