import { ListIcon } from "@/components/ListIcon";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBookedRanges, getCottage, getCottages, getReviews } from "@/content";
import { AnchorButton } from "@/components/AnchorButton";
import { Arrow } from "@/components/Arrow";
import { BookingPanel } from "@/components/BookingPanel";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SplashImage } from "@/components/SplashImage";
import { RatesTable } from "@/components/RatesTable";
import { OptionalExtras } from "@/components/OptionalExtras";
import { ButtonLink, Container, ctaArrow, Eyebrow } from "@/components/ui";

export async function generateStaticParams() {
  return (await getCottages()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cottages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCottage(slug);
  return c ? { title: c.name, description: c.strapline } : {};
}

export default async function CottagePage({ params }: PageProps<"/cottages/[slug]">) {
  const { slug } = await params;
  const cottage = await getCottage(slug);
  if (!cottage) notFound();

  const [booked, reviews, all] = await Promise.all([
    getBookedRanges(cottage.slug),
    getReviews(cottage.name),
    getCottages(),
  ]);
  const other = all.find((c) => c.slug !== cottage.slug)!;
  const [band, band2] = cottage.splash;

  return (
    <>
      <PageHero
        photo={cottage.hero}
        position={cottage.heroPosition}
        mobilePosition={cottage.heroMobilePosition}
        title={cottage.name}
        mobileFit={cottage.heroTitleFit}
        tall
      />

      {/* Facts + booking actions. The floating "Book now" waits until this has scrolled away. */}
      <section data-book-band className="bg-sand text-ink">
        <Container className="flex flex-col gap-6 py-6 xl:flex-row xl:items-center xl:gap-10">
          <dl className="flex flex-1 flex-wrap gap-x-8 gap-y-3 xl:flex-nowrap xl:justify-between">
            {[
              ["Sleeps", `${cottage.sleeps} (+${cottage.sleepsExtra} by arrangement)`],
              ["Bedrooms", cottage.bedrooms],
              ["Bathrooms", cottage.bathrooms],
              ["Dogs", "Welcome"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex shrink-0 flex-col items-center gap-4 sm:flex-row sm:gap-8">
            <AnchorButton href="#book" variant="pill" className="!bg-ink !text-white max-sm:w-full max-sm:justify-center">Check availability{ctaArrow}</AnchorButton>
            <AnchorButton href="#rates" className="sm:!text-xl">Rates</AnchorButton>
          </div>
        </Container>
      </section>

      {/* Story + gallery */}
      <section className="py-14 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-5 text-[0.9375rem] sm:text-[1.125rem] leading-relaxed text-ink/85">
            <p className="font-display text-pretty sm:text-balance text-lg font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5]">{cottage.strapline}</p>
            {cottage.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          {/* Living space, kitchen, bedroom, bathroom */}
          <div className="grid grid-cols-2 content-start gap-3">
            {cottage.gallery.map((p) => (
              <Photo key={p.src} photo={p} sizes="(min-width:1024px) 26vw, 50vw" className="aspect-square rounded-3xl" />
            ))}
          </div>
        </Container>
      </section>

      {/* Details: sand band. Facilities & features and every other list share one style: white rounded boxes. */}
      <section className="bg-sand-light py-12 sm:py-20 text-ink">
        <Container>
          {(() => {
            const groups = [
              ...cottage.layout,
              { title: "Outdoor living", items: cottage.outdoor },
              { title: "Accessibility", items: cottage.accessibility },
            ];
            const list = "space-y-7 text-base font-normal leading-snug";
            const item = (it: string) => (
              <li key={it} className="flex gap-3"><ListIcon text={it} className="mt-px h-5 w-5 shrink-0" />{it}</li>
            );
            const box = "rounded-3xl bg-white p-4 sm:p-10";
            const heading = (t: string) => (
              <>
                <span aria-hidden className="mb-4 block h-1 w-4 bg-accent" />
                <h3 className="mb-6 font-display text-xl font-semibold uppercase tracking-[0.005em] text-brand-900">{t}</h3>
              </>
            );
            const span = groups.length % 3 === 0 ? "lg:col-span-4" : "lg:col-span-6";
            return (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className={`relative z-10 -mt-28 lg:col-span-12 ${box}`}>
                  {heading("Facilities & features")}
                  <div className="grid gap-8 lg:grid-cols-3">
                    {cottage.facilities.map((col) => (
                      <ul key={col[0]} className={list}>{col.map(item)}</ul>
                    ))}
                  </div>
                </div>
                {groups.map((blk) => (
                  <div key={blk.title} className={`${span} ${box}`}>
                    {heading(blk.title)}
                    <ul className={list}>{blk.items.map(item)}</ul>
                  </div>
                ))}
              </div>
            );
          })()}
        </Container>
      </section>

      {cottage.slug === "black-hill-barn" && (
        <section className="pb-14 sm:pb-24">
          <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Eyebrow className="text-accent">Floor plan</Eyebrow>
              <h2 className="font-display text-2xl font-semibold text-brand-900 sm:text-3xl">Find your way around the barn.</h2>
              <p className="mt-5 max-w-md text-[0.9375rem] sm:text-base leading-relaxed text-ink/85">
                A light, open kitchen and reception room sits at the heart of the barn, with bedrooms and bathrooms either side and a short flight of stairs down to the lower ground floor.
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/black-hill-barn-floorplan.svg" alt="Black Hill Barn floor plan, showing the ground floor and lower ground floor" className="mx-auto h-auto w-full max-w-xl" />
          </Container>
        </section>
      )}

      <SplashImage photo={band} />

      {/* Availability + enquiry (no prices) */}
      <BookingPanel cottage={cottage} booked={booked} />

      {/* Rates (separate from availability) */}
      <RatesTable cottage={cottage} />

      <OptionalExtras />

      {band2 && <SplashImage photo={band2} />}

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="py-14 sm:py-24">
          <Container>
            <Eyebrow className="text-accent">Guest reviews</Eyebrow>
            <h2 className="mb-12 font-display text-2xl font-semibold text-brand-900">What guests say about {cottage.name}</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {reviews.slice(0, 3).map((r) => (
                <figure key={r.date + r.quote.slice(0, 10)} className="rounded-3xl bg-white p-4 sm:p-8">
                  <blockquote className="font-display text-[1.0625rem] sm:text-xl font-normal leading-[1.55]">“{r.quote}”</blockquote>
                  <figcaption className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-700">{r.date}</figcaption>
                </figure>
              ))}
            </div>
            <ButtonLink href="/reviews" variant="dark" className="mt-10">All reviews</ButtonLink>
          </Container>
        </section>
      )}

      {/* Cross-sell */}
      <section className="bg-brand-900 py-10 sm:py-16 text-white">
        <Container className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="font-display text-xl font-semibold">Looking for something {other.sleeps > cottage.sleeps ? "bigger" : "more intimate"}?</p>
          <span aria-hidden className="font-display text-xl font-semibold text-sand">|</span>
          <Link href={`/cottages/${other.slug}`} className="group inline-flex items-center gap-3 font-display text-lg font-bold hover:text-sand sm:text-2xl">
            See {other.name}
            <Arrow className="text-accent transition-transform group-hover:translate-x-1" />
          </Link>
        </Container>
      </section>
    </>
  );
}
