import { FilmStrip } from "@/components/Albums";
import { FilmGrid } from "@/components/Films";
import { Container, PageHero, SectionTitle } from "@/components/ui";
import { p } from "@/data/site";

export const metadata = { title: "Wedding Films — Kalyana Frames" };

export default function FilmsPage() {
  return (
    <>
      <PageHero title="Wedding Films" subtitle="Cinematic films, teasers and Instagram reels — with real vows, real audio and your favourite songs." image={p("couple-palace")} />
      <section className="py-16 md:py-24">
        <Container>
          <SectionTitle eyebrow="Cinematography" title="Watch our films" />
          <div className="mt-12"><FilmGrid /></div>
        </Container>
      </section>
      <FilmStrip start={5} />
      <section className="py-16 md:py-24">
        <Container className="grid gap-8 text-center md:grid-cols-3">
          {[["Teaser", "60–90 sec film ready within a week, perfect for sharing."], ["Highlight film", "5–7 min cinematic story of your wedding days."], ["Feature film", "20–40 min with vows, speeches and every ritual."]].map(([t, d]) => (
            <div key={t} className="frame p-8"><p className="title-serif text-[22px] text-brand">{t}</p><p className="mt-3 text-[14px] leading-7 text-muted">{d}</p></div>
          ))}
        </Container>
      </section>
    </>
  );
}
