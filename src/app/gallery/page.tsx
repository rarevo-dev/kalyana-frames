import { Gallery } from "@/components/Gallery";
import { Container, PageHero } from "@/components/ui";
import { p } from "@/data/site";

export const metadata = { title: "Gallery — Kalyana Frames" };

export default function GalleryPage() {
  return (
    <>
      <PageHero title="The Gallery" subtitle="Brides, couples, rituals, haldi & mehendi — tap any photo to view it large." image={p("mandap-day")} />
      <section className="py-14 md:py-20"><Container><Gallery /></Container></section>
    </>
  );
}
