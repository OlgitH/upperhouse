import type { Metadata } from "next";
import { photos, site } from "@/content";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SplashImage } from "@/components/SplashImage";
import { Arrow } from "@/components/Arrow";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sauna & spa",
  description: "A custom-built Finnish sauna, relaxation studio and local therapists overlooking the Monnow Valley.",
};

export default function SpaPage() {
  return (
    <>
      <PageHero photo={photos.spa} position="50% 55%" mobilePosition="50% 55%" title="Sauna, treatments & studio." tall />

      <section className="pb-14 sm:pb-24 pt-10 sm:pt-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <p className="max-w-4xl text-pretty sm:text-balance font-display text-lg font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5] lg:col-span-2">
            A chic, contemporary space overlooking the Monnow Valley to help you unwind, relax and revive.
          </p>
          <div className="space-y-5 text-[0.9375rem] sm:text-[1.125rem] leading-relaxed text-ink/85">
            <span aria-hidden className="mb-4 block h-1 w-14 bg-accent" />
            <p>The sauna is in our studio building, a small peaceful multi-purpose space which you are welcome to use to relax, for your own movement exercises or for a personalised movement or pilates session.</p>
            <p>Our Finnish sauna has been custom built and accommodates up to four people. After your sauna, rest in a lounger facing the beautiful Monnow Valley. In summer, enjoy the large wooden deck with 360 degree views of the rolling Herefordshire hills and Black Mountains.</p>
            <p>The studio is a shared space for guests of both Starlight Cottage and Black Hill Barn, with showering and rest room facilities as well as loungers.</p>
          </div>
          <Photo photo={photos.spa} sizes="(min-width:1024px) 50vw, 100vw" className="min-h-[360px]" />
        </Container>
      </section>

      <section className="pb-14 sm:pb-24">
        <Container className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-brand-500 p-4 sm:p-10 text-white">
            <h2 className="font-display uppercase tracking-[0.005em] text-xl font-semibold">Sauna</h2>
            <p className="mt-2 text-brand-100">Open by appointment only.</p>
            <dl className="mt-8 space-y-6">
              <div><dt className="text-xs font-bold uppercase tracking-[0.2em] text-sand">Couple · 2 hours</dt><dd className="font-display text-3xl font-semibold">£70</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-[0.2em] text-sand">Up to 4 guests · 2 hours</dt><dd className="font-display text-3xl font-semibold">£100</dd></div>
            </dl>
            <p className="mt-6 text-sm text-brand-100">Includes towels, slippers, Nespresso coffee, tea and snacks.</p>
            <p className="mt-4 text-sm font-bold text-sand">Stays of 3 to 7 nights include one complimentary 2-hour spa session. The sauna and studio are booked directly with us.</p>
          </div>
          <div className="rounded-3xl bg-brand-500 p-4 sm:p-10 text-white">
            <h2 className="font-display uppercase tracking-[0.005em] text-xl font-semibold">Treatments</h2>
            <p className="mt-5 leading-relaxed text-brand-100">Kelly Watkins is our local holistic therapist, offering reflexology, facial reflexology, a wide range of massages and reiki, alone or combined, including group bookings.</p>
            <p className="mt-4 leading-relaxed text-brand-100">Treatments are booked directly with Kelly, who will reserve the studio for you.</p>
            <a href="https://www.kellywatkinsholistic.com/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-3 font-bold underline decoration-white decoration-2 underline-offset-[6px] hover:decoration-accent">Kelly Watkins Holistic <Arrow className="text-2xl text-accent" /></a>
          </div>
          <div className="rounded-3xl bg-sand p-4 sm:p-10 text-ink">
            <h2 className="font-display uppercase tracking-[0.005em] text-xl font-semibold">Yoga, movement &amp; pilates</h2>
            <p className="mt-5 leading-relaxed">Seren Berry offers yoga. Jill Hollingsworth offers ballet and movement sessions including pilates; she trained in classical ballet with the Royal Ballet School and has taught dance and choreography.</p>
            <p className="mt-4 leading-relaxed">Yoga, pilates and ballet sessions are booked directly with the teacher.</p>
          </div>
        </Container>
      </section>

      {/* Two full-bleed photographs */}
      <SplashImage photo={photos.spaTerrace} />
      <SplashImage photo={photos.spaSauna} position="50% 88%" mobilePosition="40% 88%" className="mt-2" />

      {/* Booking banner, last thing before the footer */}
      <section className="bg-sand py-10 sm:py-16 text-brand-900">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-xl font-semibold">To book the sauna or studio, just ask. Treatments and classes are booked with the provider.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="pill">Contact us</ButtonLink>
            <ButtonLink href={`mailto:${site.email}`} variant="pill">Email us</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
