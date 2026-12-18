import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`site-container ${className}`}>{children}</div>;
}

export function Flourish({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center justify-center gap-3 ${light ? "text-gold" : "text-gold"}`} aria-hidden>
      <span className="h-px w-10 bg-current opacity-60" />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1.5 3 4 4.5 4 7.5a4 4 0 0 1-8 0C8 6.5 10.5 5 12 2Zm0 20c-1.5-3-4-4.5-4-7.5a4 4 0 0 1 8 0c0 3-2.5 4.5-4 7.5Z" opacity=".9"/></svg>
      <span className="h-px w-10 bg-current opacity-60" />
    </span>
  );
}

export function SectionTitle({ eyebrow, title, text, light = false, className = "" }: { eyebrow?: string; title: ReactNode; text?: string; light?: boolean; className?: string }) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow && <p className={`label-caps mb-3 ${light ? "text-gold" : "text-brand"}`}>{eyebrow}</p>}
      <h2 className={`title-serif text-[30px] md:text-[44px] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      <div className="mt-4"><Flourish light={light} /></div>
      {text && <p className={`mt-4 text-[15px] leading-7 ${light ? "text-white/75" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  gold: "bg-gold text-night hover:bg-[#d6ac57]",
  outline: "border border-brand text-brand hover:bg-brand hover:text-white",
  light: "border border-white/70 text-white hover:bg-white hover:text-ink",
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: keyof typeof variants; className?: string }) {
  return (
    <Link href={href} className={`label-caps inline-flex h-12 items-center justify-center gap-2 px-7 shadow-sm transition hover:-translate-y-0.5 ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function PageHero({ title, subtitle, image, position = "50% 35%" }: { title: ReactNode; subtitle?: string; image: string; position?: string }) {
  return (
    <section className="relative flex h-[52vh] min-h-[380px] items-end overflow-hidden bg-night text-white md:h-[62vh]">
      <Image src={image} alt="" fill priority sizes="100vw" quality={80} className="kenburns object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/45" />
      <div className="absolute inset-x-4 bottom-4 top-[92px] border border-white/25 md:inset-x-8 md:bottom-8 md:top-[112px]" />
      <Container className="relative pb-16 text-center md:pb-24">
        <h1 className="title-serif text-[40px] md:text-[68px]">{title}</h1>
        {subtitle && <p className="mx-auto mt-3 max-w-xl text-[15px] text-white/85 md:text-[17px]">{subtitle}</p>}
      </Container>
    </section>
  );
}
