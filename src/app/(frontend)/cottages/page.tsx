import type { Metadata } from "next";
import Link from "next/link";
import { getCottagePages, getCottages } from "@/content";
import { Photo } from "@/components/Photo";
import { ButtonLink, Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getCottagePages();
  return { title: seo.title, description: seo.description };
}

export default async function CottagesPage() {
  const [cottages, copy] = await Promise.all([getCottages(), getCottagePages()]);
  return (
    <>
      {/* No hero: "Book now" lands here, so the cottages come first. The top padding clears the fixed header. */}
      <section className="flex h-svh min-h-[34rem] flex-col pb-3 pt-[5.75rem] sm:block sm:h-auto sm:min-h-0 sm:pb-20 sm:pt-24 lg:pt-32">
        {/* Both cottages on the first screen: stacked to fill it on phones, side by side above that */}
        <Container className="min-h-0 flex-1">
          <h1 className="sr-only">{copy.listHeading}</h1>
          <div className="grid h-full grid-rows-2 gap-3 sm:h-auto sm:grid-cols-2 sm:grid-rows-none lg:gap-6">
            {cottages.map((c) => (
              <article key={c.slug} className="flex min-h-0 flex-col overflow-hidden rounded-2xl bg-brand-700 text-white sm:rounded-3xl">
                {/* The photo is a second way in; keyboard users have the links below */}
                <Link href={`/cottages/${c.slug}`} tabIndex={-1} aria-hidden className="min-h-0 flex-1 sm:flex-none">
                  <Photo photo={c.card} sizes="(min-width:640px) 50vw, 100vw" className="h-full sm:aspect-[4/3] sm:h-auto lg:aspect-[16/9]" />
                </Link>
                <div className="flex flex-col p-3 sm:flex-1 sm:p-6 lg:p-8">
                  <h2 className="font-display text-base font-semibold uppercase tracking-[0.005em] sm:text-2xl">{c.name}</h2>
                  <p className="text-xs text-brand-100 max-sm:mt-1 sm:mt-3 sm:text-base">{c.strapline}</p>
                  <p className="mt-3 hidden text-sm text-brand-200 sm:block">{c.bedrooms} · {c.bathrooms}</p>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2 sm:gap-x-10 sm:gap-y-3 sm:pt-6">
                    <ButtonLink href={`/cottages/${c.slug}`} variant="sandLink" className="!text-white">{copy.exploreLabel}</ButtonLink>
                    <ButtonLink href={`/cottages/${c.slug}#book`} variant="sandLink" className="cream-glow">{copy.availabilityLabel}</ButtonLink>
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
