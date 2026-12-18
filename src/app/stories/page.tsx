import Image from "next/image";
import Link from "next/link";
import { Container, PageHero, SectionTitle } from "@/components/ui";
import { p, stories } from "@/data/site";

export const metadata = { title: "Wedding Stories — Kalyana Frames" };

export default function StoriesPage() {
  return (
    <>
      <PageHero title="Wedding Stories" subtitle="Every wedding has its own colours, rituals and people. Here are a few we loved." image={p("varmala-couple")} />
      <section className="py-20 md:py-24">
        <Container>
          <SectionTitle eyebrow="Featured weddings" title="Love, told in frames" />
          <div className="mt-14 space-y-20">
            {stories.map((s, i) => (
              <article key={s.slug} className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <Link href={`/stories/${s.slug}`} className="group grid grid-cols-3 grid-rows-2 gap-2">
                  {s.photos.slice(0, 4).map((src, k) => (
                    <div key={src} className={`relative overflow-hidden ${k === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"} ${k === 3 ? "hidden" : ""}`}>
                      <Image src={src} alt="" fill sizes="(min-width:768px) 33vw, 66vw" quality={80} className="object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                  ))}
                </Link>
                <div>
                  <p className="label-caps text-gold">{s.place} · {s.date}</p>
                  <h2 className="title-serif mt-3 text-[32px] md:text-[42px]">{s.couple}</h2>
                  <p className="mt-4 text-[15px] leading-8 text-muted">{s.intro}</p>
                  <p className="amp mt-5 border-l-2 border-gold pl-4 text-[18px] text-ink/80">“{s.quote}”</p>
                  <Link href={`/stories/${s.slug}`} className="label-caps mt-7 inline-flex h-12 items-center bg-brand px-7 text-white transition hover:bg-brand-dark">Open the story</Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
