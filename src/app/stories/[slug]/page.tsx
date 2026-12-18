import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeartPhoto } from "@/components/Albums";
import { ButtonLink, Container, PageHero, SectionTitle } from "@/components/ui";
import { stories } from "@/data/site";

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = stories.find((x) => x.slug === slug);
  return { title: s ? `${s.couple} — Kalyana Frames` : "Story" };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = stories.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = stories.filter((x) => x.slug !== s.slug).slice(0, 3);
  return (
    <>
      <PageHero title={s.couple} subtitle={`${s.place} · ${s.date}`} image={s.cover} />
      <section className="py-16 md:py-24">
        <Container className="max-w-3xl text-center">
          <p className="text-[17px] leading-8 text-muted">{s.intro}</p>
        </Container>
        <Container className="mt-14">
          <div className="columns-2 gap-3 md:columns-3 md:gap-4">
            {s.photos.map((src, i) => (
              <div key={src} className={`relative mb-3 overflow-hidden md:mb-4 ${i % 3 === 1 ? "aspect-[2/3]" : "aspect-[4/3]"}`}>
                <Image src={src} alt="" fill sizes="(min-width:768px) 33vw, 50vw" quality={85} className="object-cover" />
              </div>
            ))}
          </div>
        </Container>
        <Container className="mt-16 grid items-center gap-10 md:grid-cols-2">
          <HeartPhoto src={s.photos[1]} className="mx-auto w-full max-w-md" />
          <div>
            <p className="amp text-[24px] leading-relaxed text-ink md:text-[30px]">“{s.quote}”</p>
            <p className="label-caps mt-5 text-brand">— {s.couple}</p>
            <ButtonLink href="/contact" className="mt-8">Plan your wedding with us</ButtonLink>
          </div>
        </Container>
      </section>
      <section className="bg-sand py-16 md:py-20">
        <Container>
          <SectionTitle title="More stories" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/stories/${o.slug}`} className="group frame block">
                <div className="relative aspect-[4/3] overflow-hidden"><Image src={o.cover} alt="" fill sizes="33vw" quality={80} className="object-cover transition duration-700 group-hover:scale-105" /></div>
                <p className="title-serif mt-3 text-center text-[18px] group-hover:text-brand">{o.couple}</p>
                <p className="label-caps mb-2 text-center text-muted">{o.place}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
