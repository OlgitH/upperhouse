import type { Metadata } from "next";
import { getSettings, getSpaPage, paragraphs, photo } from "@/content";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SplashImage } from "@/components/SplashImage";
import { Arrow } from "@/components/Arrow";
import { ButtonLink, Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSpaPage();
  return { title: seo.title, description: seo.description };
}

export default async function SpaPage() {
  const [spa, site] = await Promise.all([getSpaPage(), getSettings()]);
  const { sauna, treatments, yoga, movement, banner } = spa;
  const link = (b: { linkLabel?: string | null; linkUrl?: string | null }, cls: string) =>
    b.linkLabel && b.linkUrl ? (
      <a href={b.linkUrl} target="_blank" rel="noreferrer" className={`mt-6 inline-flex items-center gap-3 font-bold underline decoration-2 underline-offset-[6px] hover:decoration-accent ${cls}`}>{b.linkLabel} <Arrow className="text-2xl text-accent" /></a>
    ) : null;
  const [first, ...rest] = (spa.photos ?? []).map((m) => photo(m));

  return (
    <>
      <PageHero photo={photo(spa.hero.image, spa.hero.mobileImage, spa.hero)} title={spa.hero.title} mobileFit={spa.hero.phoneTitleSize ?? undefined} tall />

      <section className="pb-14 sm:pb-24 pt-10 sm:pt-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <p className="max-w-4xl text-pretty sm:text-balance font-display text-lg font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5] lg:col-span-2">
            {spa.lead}
          </p>
          <div className="space-y-5 text-[0.9375rem] sm:text-[1.125rem] leading-relaxed text-ink/85">
            <span aria-hidden className="mb-4 block h-1 w-14 bg-accent" />
            {paragraphs(spa.body).map((p) => <p key={p}>{p}</p>)}
          </div>
          <Photo photo={photo(spa.image)} sizes="(min-width:1024px) 50vw, 100vw" className="min-h-[360px]" />
        </Container>
      </section>

      <section className="pb-14 sm:pb-24">
        <Container className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-500 p-4 sm:p-10 text-white">
            <h2 className="font-display uppercase tracking-[0.005em] text-xl font-semibold">{sauna.title}</h2>
            <p className="mt-2 text-brand-100">{sauna.subtitle}</p>
            <dl className="mt-8 space-y-6">
              {(sauna.prices ?? []).map((p) => (
                <div key={p.id}><dt className="text-xs font-bold uppercase tracking-[0.2em] text-sand">{p.label}</dt><dd className="font-display text-3xl font-semibold">{p.price}</dd></div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-brand-100">{sauna.included}</p>
            <p className="mt-4 text-sm font-bold text-sand">{sauna.note}</p>
          </div>
          {/* Dark and light alternate, in reading order */}
          <div className="rounded-3xl bg-sand p-4 sm:p-10 text-ink">
            <h2 className="font-display uppercase tracking-[0.005em] text-xl font-semibold">{treatments.title}</h2>
            {paragraphs(treatments.body).map((p, i) => <p key={p} className={`${i ? "mt-4" : "mt-5"} leading-relaxed`}>{p}</p>)}
            {link(treatments, "decoration-brand-900")}
          </div>
          <div className="rounded-3xl bg-brand-500 p-4 sm:p-10 text-white">
            <h2 className="font-display uppercase tracking-[0.005em] text-xl font-semibold">{yoga.title}</h2>
            {paragraphs(yoga.body).map((p, i) => <p key={p} className={`${i ? "mt-4" : "mt-5"} leading-relaxed text-brand-100`}>{p}</p>)}
            {link(yoga, "decoration-white")}
          </div>
          <div className="rounded-3xl bg-sand p-4 sm:p-10 text-ink">
            <h2 className="font-display uppercase tracking-[0.005em] text-xl font-semibold">{movement.title}</h2>
            {paragraphs(movement.body).map((p, i) => <p key={p} className={`${i ? "mt-4" : "mt-5"} leading-relaxed`}>{p}</p>)}
            {link(movement, "decoration-brand-900")}
          </div>
        </Container>
      </section>

      {/* Full-bleed photographs */}
      {first && <SplashImage photo={first} />}
      {rest.map((p) => <SplashImage key={p.src} photo={p} className="mt-2" />)}

      {/* Booking banner, last thing before the footer */}
      <section className="bg-sand py-10 sm:py-16 text-brand-900">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-xl font-semibold">{banner.text}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="pill">{banner.contactButton}</ButtonLink>
            <ButtonLink href={`mailto:${site.email}`} variant="pill">{banner.emailButton}</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
