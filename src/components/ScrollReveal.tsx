"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Gentle fade-up as sections scroll into view.
 * Targets section titles, framed photos, feature panels and cards automatically,
 * so pages need no extra markup. Content stays visible if JS is off.
 */
const TARGETS = "main section h2, main .frame, main .bg-sand > *, main article, main dl > div, main ol > li";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9 && !el.closest("header")
    );
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
