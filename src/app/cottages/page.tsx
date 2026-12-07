import type { Metadata } from "next";
import Link from "next/link";
import { getCottages } from "@/content";
import { Photo } from "@/components/Photo";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Luxury holiday cottages",
  description: "Starlight Cottage (sleeps 2) and Black Hill Barn (sleeps 4): two converted stone barns on Black Hill, Craswall.",
};

export default async function CottagesPage() {
  const cottages = await getCottages();
  return (
    <>
      {/* No hero: "Book now" lands here, so the cottages come first. The top padding clears the fixed header. */}
      <section className="pb-12 pt-24 sm:pb-20 lg:pt-32">
        {/* Side by side at every size, so both cottages are on the first screen */}
        <Container>
          <h1 className="sr-only">Our cottages</h1>
          <div className="grid grid-cols-2 gap-3 lg:gap-6">
            {cottages.map((c) => (
              <article key={c.slug} className="flex flex-col overflow-hidden rounded-2xl bg-brand-700 text-white sm:rounded-3xl">
                {/* The photo is a second way in; keyboard users have the links below */}
                <Link href={`/cottages/${c.slug}`} tabIndex={-1} aria-hidden>
                  <Photo photo={c.card ?? c.hero} sizes="50vw" className="aspect-[3/4] sm:aspect-[4/3] lg:aspect-[16/9]" />
                </Link>
                <div className="flex flex-1 flex-col p-3 sm:p-6 lg:p-8">
                  <h2 className="font-display text-base font-semibold uppercase tracking-[0.005em] sm:text-2xl">{c.name}</h2>
                  <p className="mt-2 text-xs text-brand-100 sm:mt-3 sm:text-base">{c.strapline}</p>
                  <p className="mt-3 hidden text-sm text-brand-200 sm:block">{c.bedrooms} · {c.bathrooms}</p>
                  <div className="mt-auto flex flex-wrap gap-x-10 gap-y-3 pt-4 sm:pt-6">
                    <ButtonLink href={`/cottages/${c.slug}`} variant="sandLink" className="max-sm:!gap-1.5 max-sm:!text-[11px] max-sm:!tracking-[0.06em]">Explore</ButtonLink>
                    <ButtonLink href={`/cottages/${c.slug}#book`} variant="sandLink" className="max-sm:!gap-1.5 max-sm:!text-[11px] max-sm:!tracking-[0.06em]"><span><span className="max-sm:hidden">Check </span>Availability</span></ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
