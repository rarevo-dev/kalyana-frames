import type { Metadata } from "next";
import { Comfortaa, Playfair_Display, Source_Sans_3, Zilla_Slab } from "next/font/google";
import "./globals.css";
import { Chrome } from "@/components/Chrome";

const heading = Zilla_Slab({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-heading", display: "swap" });
const amp = Playfair_Display({ subsets: ["latin"], weight: ["500"], style: ["italic"], variable: "--font-amp", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const numbers = Comfortaa({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-numbers", display: "swap" });

export const metadata: Metadata = {
  title: "Kalyana Frames — Indian Wedding Photography & Films",
  description: "Candid wedding photography, cinematic films and heirloom albums for Indian weddings across India and abroad.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${amp.variable} ${body.variable} ${numbers.variable}`}>
      <body>
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
