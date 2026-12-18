"use client";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ScrollReveal } from "./ScrollReveal";

/** The welcome page ("/") is a full-screen intro with no header or footer. */
export function Chrome({ children }: { children: React.ReactNode }) {
  const intro = usePathname() === "/";
  return (
    <>
      {!intro && <Header />}
      <main>{children}</main>
      {!intro && <Footer />}
      <ScrollReveal />
    </>
  );
}
