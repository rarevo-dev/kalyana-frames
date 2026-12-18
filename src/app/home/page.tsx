import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";
import { ButtonLink, Container, Flourish, SectionTitle } from "@/components/ui";
import { Collage, FilmStrip, HeartWall, PolaroidWall } from "@/components/Albums";
import { FilmGrid } from "@/components/Films";
import { p, services, stats, stories } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[100svh] min-h-[600px] overflow-hidden bg-night text-white">
        <Image src={p("couple-lights")} alt="Bride and groom under fairy lights" fill priority sizes="100vw" quality={90} className="kenburns object-cover object-[center_35%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/50" />
        <div className="absolute inset-x-4 bottom-4 top-[92px] border border-white/25 md:inset-x-8 md:bottom-8 md:top-[112px]" />
        <Container className="relative flex h-full flex-col items-center justify-end pb-24 text-center md:pb-32">
          <p className="animate-fade-up label-caps text-gold">Indian Wedding Photography & Films</p>
          <h1 className="animate-fade-up title-serif mt-4 text-[44px] md:text-[86px]" style={{ animationDelay: ".15s" }}>
            Your Story <span className="amp text-gold">&</span> Ours
          </h1>
          <p className="animate-fade-up mt-4 max-w-xl text-[15px] text-white/85 md:text-[18px]" style={{ animationDelay: ".3s" }}>From haldi mornings to vidaai tears — candid, colourful and timeless.</p>
          <div className="animate-fade-up mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: ".45s" }}>
            <ButtonLink href="/gallery" variant="gold">View the gallery</ButtonLink>
            <ButtonLink href="/films" variant="light">Watch films</ButtonLink>
          </div>
        </Container>
      </section>

      {/* Intro + heart collage */}
      <section className="py-20 md:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="label-caps text-brand">Namaste, we are Kalyana Frames</p>
            <h2 className="title-serif mt-3 text-[32px] md:text-[48px]">We frame love the <span className="amp text-brand">Indian</span> way</h2>
            <div className="mt-5 flex justify-start"><Flourish /></div>
            <p className="mt-5 text-[15px] leading-8 text-muted">Twelve years, six hundred weddings and countless baraats later, we still get goosebumps at every varmala. We blend candid storytelling with the rituals your family holds dear — so your photos feel like you, and your grandchildren can feel the day too.</p>
            <div className="mt-8 grid grid-cols-4 gap-4 border-y border-line py-6">
              {stats.map((s) => (
                <div key={s.label} className="text-center"><p className="font-num text-[24px] text-brand md:text-[30px]">{s.n}</p><p className="label-caps mt-1 text-muted">{s.label}</p></div>
              ))}
            </div>
            <ButtonLink href="/about" variant="outline" className="mt-8">Meet the team</ButtonLink>
          </div>
          <div className="wall-bg p-5 md:p-10"><HeartWall width="100%" /></div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-sand py-20 md:py-28">
        <Container>
          <SectionTitle eyebrow="What we do" title="Photographs, films & albums" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <article key={s.title} className="group frame">
                <div className={`relative overflow-hidden ${i % 2 ? "arch" : ""} aspect-[4/5]`}>
                  <Image src={s.img} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" quality={80} className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-4 text-center">
                  <h3 className="title-serif text-[19px]">{s.title}</h3>
                  <p className="mt-2 text-[14px] leading-6 text-muted">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Collage */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionTitle eyebrow="Recent frames" title="A collage of celebrations" />
          <div className="mt-14"><Collage start={4} /></div>
          <div className="mt-10 text-center"><ButtonLink href="/albums">See all album styles</ButtonLink></div>
        </Container>
      </section>

      {/* Film strip */}
      <FilmStrip start={8} />

      {/* Stories */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionTitle eyebrow="Wedding stories" title="Real couples, real moments" />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {stories.slice(0, 2).map((s) => (
              <Link key={s.slug} href={`/stories/${s.slug}`} className="group relative block aspect-[4/3] overflow-hidden bg-night">
                <Image src={s.cover} alt={s.couple} fill sizes="(min-width:768px) 50vw, 100vw" quality={80} className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-6 text-white md:p-8">
                  <p className="label-caps text-gold">{s.place} · {s.date}</p>
                  <p className="title-serif mt-2 text-[28px] md:text-[36px]">{s.couple}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Polaroid wall */}
      <section>
        <Container><SectionTitle eyebrow="On our wall" title="Moments we can't stop looking at" className="mb-6" /></Container>
        <PolaroidWall start={2} />
      </section>

      {/* Films */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionTitle eyebrow="Cinematography" title="Wedding films" text="Real vows, real laughter and music — edited like cinema." />
          <div className="mt-14"><FilmGrid limit={3} /></div>
          <div className="mt-10 text-center"><ButtonLink href="/films" variant="outline">All films</ButtonLink></div>
        </Container>
      </section>

      {/* Testimonial */}
      <section className="relative overflow-hidden bg-night py-20 text-white md:py-28">
        <Image src={p("mandap-ballroom")} alt="" fill sizes="100vw" quality={60} className="object-cover opacity-25" />
        <Container className="relative max-w-3xl text-center">
          <Quote className="mx-auto h-10 w-10 text-gold" />
          <p className="amp mt-6 text-[22px] leading-relaxed md:text-[30px]">“{stories[2].quote}”</p>
          <p className="label-caps mt-6 text-gold">{stories[2].couple} · {stories[2].place}</p>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24">
        <Container className="text-center">
          <SectionTitle eyebrow="Dates fill up fast" title={<>Let's capture your <span className="amp text-brand">shubh</span> day</>} text="Tell us your dates and city — we'll send availability and packages within a day." />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Check availability</ButtonLink>
            <ButtonLink href="/packages" variant="outline">See packages</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
