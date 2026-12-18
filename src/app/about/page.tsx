import Image from "next/image";
import { HeartPhoto } from "@/components/Albums";
import { ButtonLink, Container, PageHero, SectionTitle } from "@/components/ui";
import { p, stats } from "@/data/site";

export const metadata = { title: "About — Kalyana Frames" };

const team = [
  { name: "Lead Photographer", img: p("cat-grooms") },
  { name: "Cinematographer", img: p("couple-laughing") },
  { name: "Album Designer", img: p("bride-saree-garden") },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" subtitle="A small team of storytellers who love Indian weddings." image={p("haldi-flowers")} />
      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <HeartPhoto src={p("couple-flowers")} className="mx-auto w-full max-w-lg" />
          <div>
            <SectionTitle eyebrow="Our story" title="Twelve years of shaadi magic" className="!mx-0 !text-left [&>div]:justify-start" />
            <p className="mt-5 text-[15px] leading-8 text-muted">We started with one camera at a cousin's wedding in Hyderabad. Today we travel across India and abroad, but the idea is the same: be invisible, be ready, and capture the real feelings — the nervous smile before the pheras, the dadi dancing at sangeet, the quiet hug at vidaai.</p>
            <div className="mt-8 grid grid-cols-4 gap-4">
              {stats.map((s) => <div key={s.label} className="text-center"><p className="font-num text-[26px] text-brand">{s.n}</p><p className="label-caps text-muted">{s.label}</p></div>)}
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-sand py-16 md:py-24">
        <Container>
          <SectionTitle eyebrow="The team" title="Behind the cameras" />
          <div className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-3">
            {team.map((t) => (
              <div key={t.name} className="text-center">
                <div className="frame arch mx-auto"><div className="arch relative aspect-[3/4] overflow-hidden"><Image src={t.img} alt="" fill sizes="30vw" quality={80} className="object-cover" /></div></div>
                <p className="title-serif mt-4 text-[18px]">{t.name}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center"><ButtonLink href="/contact">Work with us</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
