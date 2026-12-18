"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Brand";
import { nav } from "@/data/site";

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const onPhoto = !solid;
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${onPhoto ? "bg-gradient-to-b from-black/55 to-transparent" : "bg-canvas/95 shadow-[0_6px_24px_rgba(31,21,18,0.08)] backdrop-blur"}`}>
      <div className="site-container flex h-[76px] items-center justify-between md:h-[88px]">
        <Logo light={onPhoto} />
        <nav className="hidden items-center gap-6 xl:flex 2xl:gap-10">
          {nav.map((n) => {
            const on = path === n.href || (n.href !== "/home" && path.startsWith(n.href));
            return (
              <Link key={n.href} href={n.href} className={`label-caps relative py-2 transition ${onPhoto ? "text-white/90 hover:text-white" : "text-ink/75 hover:text-brand"} ${on ? (onPhoto ? "!text-white" : "!text-brand") : ""}`}>
                {n.label}
                {on && <span className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}
              </Link>
            );
          })}
          <Link href="/contact" className="label-caps inline-flex h-11 items-center bg-brand px-6 text-white shadow-md transition hover:-translate-y-0.5 hover:bg-brand-dark">
            Check dates
          </Link>
        </nav>
        <button onClick={() => setOpen(true)} className={`xl:hidden ${onPhoto ? "text-white" : "text-ink"}`} aria-label="Open menu">
          <Menu className="h-7 w-7" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-night/96 px-6 py-6 text-white xl:hidden">
          <div className="flex items-center justify-between">
            <Logo light />
            <button onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-7 w-7" /></button>
          </div>
          <nav className="mt-12 flex flex-col gap-6">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="font-display text-[30px] font-bold uppercase tracking-wide hover:text-gold">{n.label}</Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
