import type { Metadata } from "next";
import { getPackagesPage, getSettings, lines, photo } from "@/content";
import { OptionalExtras } from "@/components/OptionalExtras";
import { PageHero } from "@/components/PageHero";
import { SplashImage } from "@/components/SplashImage";
import { ButtonLink, Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPackagesPage();
  return { title: seo.title, description: seo.description };
}

const tones = ["bg-brand-500 text-white", "bg-sand text-ink"];

export default async function PackagesPage() {
  const [copy, site] = await Promise.all([getPackagesPage(), getSettings()]);
  const doc = copy.document;
  return (
    <>
      <PageHero photo={photo(copy.hero.image, copy.hero.mobileImage, copy.hero)} title={copy.hero.title} mobileFit={copy.hero.phoneTitleSize ?? undefined} introLeft>
        {copy.intro}
      </PageHero>

      <section className="pb-12 sm:pb-20">
        <Container className="grid gap-4 md:grid-cols-2">
          {(copy.groups ?? []).map((g, i) => (
            <div key={g.id} className={`rounded-3xl p-4 sm:p-10 ${tones[i % tones.length]}`}>
              <h2 className="font-display text-2xl font-semibold uppercase tracking-[0.005em]">{g.title}</h2>
              <p className="mt-4 leading-relaxed opacity-90">{g.text}</p>
              <ul className="mt-6 space-y-2 text-[0.9375rem] sm:text-lg font-semibold">
                {lines(g.items).map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-cream pb-12 sm:pb-20">
        <Container className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-white p-4 sm:p-10">
          <div>
            <h2 className="font-display text-xl font-semibold text-brand-900 sm:text-2xl">{doc.heading}</h2>
            <p className="mt-3 max-w-xl text-[0.9375rem] sm:text-base leading-relaxed">
              {doc.text}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {doc.url && (
              <ButtonLink href={doc.url} target="_blank" rel="noreferrer">{doc.viewButton}</ButtonLink>
            )}
            <ButtonLink href={`mailto:${site.email}?subject=Stay%20packages`} variant="pill" className="!bg-ink !text-white">{doc.emailButton}</ButtonLink>
          </div>
        </Container>
      </section>

      <OptionalExtras hideEyebrow />
      <SplashImage photo={photo(copy.bottomImage)} />
    </>
  );
}
