import type { Metadata } from "next";
import { getContactPage, getCottages, getSettings, lines, photo, telHref } from "@/content";
import { ButtonLink, Container } from "@/components/ui";
import { LocationMap } from "@/components/LocationMap";
import { PageHero } from "@/components/PageHero";
import { SplashImage } from "@/components/SplashImage";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContactPage();
  return { title: seo.title, description: seo.description };
}

export default async function ContactPage() {
  const [cottages, copy, site] = await Promise.all([getCottages(), getContactPage(), getSettings()]);
  return (
    <>
      <PageHero
        photo={photo(copy.hero.image, copy.hero.mobileImage, copy.hero)}
        mobileFit={copy.hero.phoneTitleSize ?? undefined}
        title={copy.hero.title}
        aside={
          <div className="space-y-8 text-brand-900">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">{copy.labels.email}</p>
              <a href={`mailto:${site.email}`} className="mt-2 block whitespace-nowrap font-display text-lg font-semibold hover:text-accent">{site.email}</a>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">{copy.labels.phone}</p>
              <a href={telHref(site.phone)} className="mt-2 block font-display text-lg font-semibold hover:text-accent">{site.phone}</a>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">{copy.labels.address}</p>
              <address className="mt-2 not-italic leading-relaxed">{lines(site.address).map((l) => <span key={l} className="block">{l}</span>)}</address>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">{copy.labels.what3words}</p>
              <a
                href={`https://what3words.com/${site.what3words}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block font-display text-xl font-bold hover:text-accent"
              >
                {"///"}{site.what3words}
              </a>
            </div>
          </div>
        }
      >
        {copy.intro}
      </PageHero>
      <section className="pb-10 sm:pb-16">
        <Container>
          <LocationMap
            title={`Map showing ${lines(site.address).join(", ")}`}
            lat={site.lat}
            lng={site.lng}
            what3words={site.what3words}
            googleLabel={copy.labels.googleMaps}
            what3wordsLabel={copy.labels.what3wordsLink}
          />
        </Container>
      </section>
      <section className="pb-12 sm:pb-20">
        <Container>
          <div className="rounded-3xl bg-sand p-4 sm:p-10">
            <h2 className="font-display text-xl font-semibold">{copy.booking.heading}</h2>
            <p className="mt-2 max-w-2xl">{copy.booking.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {cottages.map((c) => (
                <ButtonLink key={c.slug} href={`/cottages/${c.slug}#book`} variant="pill" className="!px-4 !py-2 !text-base">{c.name}</ButtonLink>
              ))}
              <ButtonLink href="/packages" variant="pill" className="!px-4 !py-2 !text-base">{copy.booking.packagesButton}</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <SplashImage photo={photo(copy.bottomImage)} />
    </>
  );
}
