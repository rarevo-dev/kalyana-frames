import { Check } from "lucide-react";
import { ButtonLink, Container, PageHero, SectionTitle } from "@/components/ui";
import { p, packages } from "@/data/site";

export const metadata = { title: "Packages — Kalyana Frames" };

export default function PackagesPage() {
  return (
    <>
      <PageHero title="Packages" subtitle="Clear pricing for photos, films and albums. Every package can be customised." image={p("reception-lawn")} />
      <section className="py-16 md:py-24">
        <Container>
          <SectionTitle eyebrow="Choose your package" title="Made for every celebration" />
          <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-3">
            {packages.map((k) => (
              <div key={k.name} className={`relative flex flex-col border bg-panel p-8 ${k.featured ? "border-brand shadow-[0_20px_50px_rgba(142,42,42,0.18)] lg:-translate-y-4" : "border-line"}`}>
                {k.featured && <span className="label-caps absolute -top-3 left-1/2 -translate-x-1/2 bg-gold px-4 py-1 text-night">Most loved</span>}
                <p className="title-serif text-[26px]">{k.name}</p>
                <p className="label-caps mt-1 text-muted">{k.days}</p>
                <p className="font-num mt-5 text-[36px] text-brand">{k.price}</p>
                <ul className="mt-6 flex-1 space-y-3 text-[14px]">
                  {k.items.map((it) => <li key={it} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{it}</li>)}
                </ul>
                <ButtonLink href="/contact" variant={k.featured ? "primary" : "outline"} className="mt-8 w-full">Enquire</ButtonLink>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-[13px] text-muted">Travel and stay outside the city are extra. Prices are examples for this demo.</p>
        </Container>
      </section>
    </>
  );
}
