import type { Metadata } from "next";
import { getLocationPage, getSettings, lines, photo } from "@/content";
import { PageHero } from "@/components/PageHero";
import { SplashImage } from "@/components/SplashImage";
import { NamedIcon } from "@/components/ListIcon";
import { Container, Eyebrow } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getLocationPage();
  return { title: seo.title, description: seo.description };
}

export default async function LocationPage() {
  const [copy, site] = await Promise.all([getLocationPage(), getSettings()]);
  const heading = "flex items-center gap-3 font-display uppercase tracking-[0.005em] text-xl font-semibold";

  return (
    <>
      <PageHero photo={photo(copy.hero.image, copy.hero.mobileImage, copy.hero)} title={copy.hero.title} mobileFit={copy.hero.phoneTitleSize ?? undefined} />
      <section className="bg-sand-light py-12 sm:py-20">
        <Container className="grid gap-4 lg:grid-cols-3">
          <p className="mb-8 max-w-4xl text-pretty sm:text-balance font-display text-lg font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5] lg:col-span-3">
            {copy.lead}
          </p>
          <div className="rounded-3xl bg-white p-4 sm:p-10 text-ink">
            <NamedIcon name="pin" className="mb-4 h-8 w-8" />
            <Eyebrow className="text-accent">{copy.satnav.label}</Eyebrow>
            <p className="font-display text-3xl font-semibold">{copy.satnav.postcode}</p>
            <p className="mt-2 text-ink/80">{copy.satnav.note}</p>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-accent">{copy.satnav.what3wordsLabel}</p>
            <p className="text-xl font-semibold">{"///"}{site.what3words}</p>
            <address className="mt-8 not-italic text-ink/80">{lines(site.address).map((l) => <span key={l} className="block">{l}</span>)}</address>
          </div>
          <div className="rounded-3xl bg-white p-4 sm:p-10 lg:col-span-2">
            {(copy.driving ?? []).map((d, i) => (
              <div key={d.id} className={i ? "mt-10" : ""}>
                <h2 className={`${heading} text-brand-900`}><NamedIcon name="car" className="h-7 w-7 shrink-0" />{d.title}</h2>
                <p className="mt-4 text-[0.9375rem] sm:text-[1.125rem] leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-white p-4 sm:p-10 text-ink lg:col-span-3">
            <h2 className={heading}><NamedIcon name="train" className="h-7 w-7 shrink-0" />{copy.train.title}</h2>
            <p className="mt-3 max-w-2xl text-ink/80">{copy.train.text}</p>
          </div>
        </Container>
      </section>
      <SplashImage photo={photo(copy.bottomImage)} />
    </>
  );
}
