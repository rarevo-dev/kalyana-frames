import { BookAlbum } from "@/components/BookAlbum";
import { Collage, FilmStrip, FrameWall, HeartCollage, HeartPhoto, PolaroidWall } from "@/components/Albums";
import { Container, PageHero, SectionTitle } from "@/components/ui";
import { p } from "@/data/site";

export const metadata = { title: "Albums — Kalyana Frames" };

export default function AlbumsPage() {
  return (
    <>
      <PageHero title="Album Styles" subtitle="Hearts, collages, gallery walls, polaroids and heirloom books — pick your favourite style." image={p("bride-red-lehenga")} position="50% 25%" />

      <section className="py-20 md:py-24">
        <Container>
          <SectionTitle eyebrow="Style 1" title="The heart album" text="Dozens of moments from your day, arranged into one heart." />
          <div className="mt-12 grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <HeartCollage size="min(90vw, 620px)" start={3} />
            <div className="grid grid-cols-2 gap-6">
              <HeartPhoto src={p("couple-lights-close")} />
              <HeartPhoto src={p("bride-pink")} />
              <HeartPhoto src={p("varmala-couple")} />
              <HeartPhoto src={p("bride-south")} />
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container><SectionTitle eyebrow="Style 2" title="The gallery wall" text="Gold frames, jharokha arches, round and oval frames — every photo different, all on one wall." className="mb-8" /></Container>
        <FrameWall start={6} />
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <SectionTitle eyebrow="Style 3" title="The heirloom book" text="Turn the pages of a classic wedding album." />
          <div className="mt-12"><BookAlbum /></div>
        </Container>
      </section>

      <section>
        <Container><SectionTitle eyebrow="Style 4" title="The polaroid string" className="mb-6" /></Container>
        <PolaroidWall start={10} />
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <SectionTitle eyebrow="Style 5" title="The magazine collage" />
          <div className="mt-12 space-y-3"><Collage start={12} /><Collage start={19} /></div>
        </Container>
      </section>

      <section className="pb-20">
        <Container><SectionTitle eyebrow="Style 6" title="The film reel" className="mb-10" /></Container>
        <FilmStrip start={0} />
      </section>
    </>
  );
}
