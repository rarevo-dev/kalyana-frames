import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Container, PageHero } from "@/components/ui";
import { p, studio } from "@/data/site";

export const metadata = { title: "Contact — Kalyana Frames" };

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" subtitle="Tell us your dates — we'll send availability within a day." image={p("ring-hands")} />
      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="label-caps text-brand">Say namaste</p>
            <h2 className="title-serif mt-3 text-[32px]">Let's talk about your wedding</h2>
            <div className="mt-8 space-y-5 text-[15px]">
              <p className="flex gap-4"><Phone className="h-5 w-5 text-gold" /><span className="font-num">{studio.phone}</span></p>
              <p className="flex gap-4"><Mail className="h-5 w-5 text-gold" />{studio.email}</p>
              <p className="flex gap-4"><MapPin className="h-5 w-5 text-gold" />{studio.city}</p>
            </div>
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
