import Link from "next/link";
import type { CSSProperties } from "react";
import { getCottages, getDownloads, getHome, getReviews, paragraphs, photo } from "@/content";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { AnchorButton } from "@/components/AnchorButton";
import { Reveal } from "@/components/Reveal";
import { SplashImage } from "@/components/SplashImage";
import { Arrow } from "@/components/Arrow";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

/** The packages "C": the left edge is a gentle, even curve, furthest out halfway down. */
const PACKAGES_C =
  "polygon(18% 0%, 14.6% 5%, 11.5% 10%, 8.8% 15%, 6.5% 20%, 4.5% 25%, 2.9% 30%, 1.6% 35%, 0.7% 40%, 0.2% 45%, 0% 50%, 0.2% 55%, 0.7% 60%, 1.6% 65%, 2.9% 70%, 4.5% 75%, 6.5% 80%, 8.8% 85%, 11.5% 90%, 14.6% 95%, 18% 100%, 100% 100%, 100% 0)";

export default async function Home() {
  const [cottages, reviews, home, downloads] = await Promise.all([getCottages(), getReviews(), getHome(), getDownloads()]);
  const hasDownloads = downloads.length > 0;
  const featuredId = typeof home.quote.review === "object" ? home.quote.review?.id : home.quote.review;
  const featured = reviews.find((r) => r.id === featuredId) ?? reviews[0];

  const aboutPhotos = (home.about.images ?? []).slice(0, 3).map((m) => photo(m));

  return (
    <>
      <PageHero
        photo={photo(home.hero.image, home.hero.mobileImage, home.hero)}
        title={home.hero.title}
        mobileFit={home.hero.phoneTitleSize ?? undefined}
        tall
        lowered
        heightClass="min-h-[90vh] max-sm:min-h-[90svh]"
        actions={
          <>
            <AnchorButton href="#cottages" variant="heroPill">{home.hero.cottagesButton}</AnchorButton>
            <ButtonLink href="/spa" variant="heroPill">{home.hero.spaButton}</ButtonLink>
          </>
        }
        mobileActions={
          <>
            <AnchorButton href="#cottages" variant="heroBar">{home.hero.cottagesButton} <Arrow className="text-accent" /></AnchorButton>
            <ButtonLink href="/spa" variant="heroBar">{home.hero.spaButton} <Arrow className="text-accent" /></ButtonLink>
          </>
        }
      />

      {/* Cottages and intro in one white section: intro text on the left (columns 1-5), two thumbnail cards on the right (columns 6-12), in a wider container */}
      <section id="cottages" className="bg-haze py-10 sm:py-14">
        <div className="mx-auto grid w-full max-w-[96rem] grid-cols-12 items-center gap-x-8 gap-y-10 px-4 sm:px-8">
          <p className="col-span-12 font-display text-lg font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5] lg:col-span-5 lg:w-[calc(100%+3rem)]">
            {home.cottages.statement}
          </p>
          <div className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:pl-16">
            {cottages.map((c, i) => (
              <Reveal key={c.slug} delay={i * 150}>
                <Link href={`/cottages/${c.slug}`} className="group block h-full overflow-hidden rounded-3xl bg-brand-900 text-white transition-colors hover:bg-brand-800">
                  <Photo photo={c.card} sizes="(min-width:1024px) 25vw, (min-width:640px) 40vw, 100vw" className="aspect-[4/3] [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover:[&_img]:scale-110 motion-reduce:[&_img]:transition-none" />
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display uppercase tracking-[0.005em] text-lg font-semibold">{c.name}</h3>
                    <span className="mt-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-sand">
                      {home.cottages.cardLink}
                      <Arrow className="text-base text-accent transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Spa */}
      <section className="grid lg:grid-cols-2">
        <Photo photo={photo(home.spa.image)} sizes="(min-width:1024px) 50vw, 100vw" className="min-h-[420px]" />
        <div className="flex flex-col justify-center bg-sand p-8 text-ink sm:p-16">
          <Eyebrow>{home.spa.eyebrow}</Eyebrow>
          <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl">{home.spa.heading}</h2>
          <p className="mt-6 max-w-lg text-[0.9375rem] sm:text-base leading-relaxed">
            {home.spa.text}
          </p>
          {home.spa.offer && (
            <p className="mt-6 max-w-lg border-l-4 border-accent pl-4 font-display text-base font-semibold leading-snug text-brand-900 sm:text-lg">{home.spa.offer}</p>
          )}
          <ButtonLink href="/spa" variant="pill" className="mt-8 self-start">{home.spa.button}</ButtonLink>
        </div>
      </section>

      {/* Intro */}
      <section className={`pb-14 sm:pb-24 lg:pt-24 ${aboutPhotos.length ? "" : "pt-14 sm:pt-24"}`}>
        <Container className={`grid items-center gap-10 lg:gap-10 xl:gap-20 ${aboutPhotos.length > 1 ? "lg:grid-cols-[3fr_2fr] xl:grid-cols-[2fr_1fr]" : "lg:grid-cols-2"}`}>
          <div>
            <h2 className="font-display text-xl font-semibold leading-snug text-brand-900 sm:text-3xl">
              {home.about.heading}
            </h2>
            <div className="mt-8 space-y-5 text-[0.9375rem] sm:text-[1.125rem] leading-relaxed text-ink/85">
              {paragraphs(home.about.body).map((p) => <p key={p}>{p}</p>)}
            </div>
            <ButtonLink href="/experience" variant="pill" className="mt-10 !bg-sand">{home.about.button}</ButtonLink>
          </div>
          {/*
            Up to three photos, offset from one another. At lg and up the stack sits beside the text, text takes two thirds of the width and the photos one third. The stack is as tall as the text plus most of the section's padding, and runs to within 3rem of the screen's right edge.
            Below that only the first shows, edge to edge, above the heading.
          */}
          <div className="order-first -mx-4 flex flex-col gap-4 sm:-mx-8 lg:order-none lg:mx-0 lg:-my-8 lg:-mr-[calc(max(0px,(100vw-80rem)/2)-1rem)] lg:self-stretch">
            {aboutPhotos.map((p, i) => (
              <Photo
                key={`${p.src}-${i}`}
                photo={p}
                sizes="(min-width:1024px) 34vw, 100vw"
                className={`aspect-[5/4] lg:rounded-3xl lg:!bg-transparent ${i ? "hidden lg:block" : ""} ${
                  aboutPhotos.length > 1
                    ? (aboutPhotos.length === 3 && i === 1 ? "lg:w-full lg:translate-x-[3%]" : "lg:w-full") + " lg:aspect-auto lg:min-h-44 lg:flex-1"
                    : "lg:aspect-square lg:w-full"
                }`}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Experience strip */}
      <section className="grid md:grid-cols-3">
        {(home.tiles ?? []).map((x) => (
          <Link key={x.id} href={x.href} className="group relative block">
            <Photo photo={photo(x.image)} sizes="(min-width:768px) 33vw, 100vw" className="aspect-square md:aspect-[4/5]" />
            <div className="absolute inset-x-0 bottom-0 bg-brand-900 p-6 text-white transition-colors group-hover:bg-accent group-hover:text-white">
              <p className="font-display uppercase tracking-[0.005em] text-xl font-semibold">{x.title}</p>
              <p className="mt-1 text-sm opacity-80">{x.text}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Packages: the greige "C", washed out towards its curved edge, bleeds off the top, bottom and right of the sand band. On mobile there is no shape, just a light sand pill button under the text. */}
      <section className="relative bg-sand text-ink">
        <Container className="pb-8 pt-10 sm:pt-16 lg:py-24">
          <div className="lg:w-[58%]">
            <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl">{home.packages.heading}</h2>
            <p className="mt-6 max-w-xl text-[0.9375rem] sm:text-base leading-relaxed">
              {home.packages.text}
            </p>
          </div>
        </Container>
        <div className="relative flex flex-col items-start gap-3 px-4 pb-10 sm:pb-16 sm:px-8 lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-[36%] lg:p-0">
          {/* A second, fainter copy of the shape behind, shifted to the left */}
          <span aria-hidden style={{ clipPath: PACKAGES_C }} className="absolute inset-y-0 -left-20 right-0 hidden bg-linear-to-r from-[#cdc8ba]/30 via-[#cdc8ba]/60 to-[#cdc8ba]/75 lg:block" />
          <Link href="/packages" style={{ "--packages-c": PACKAGES_C } as CSSProperties} className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-sand-light px-4 py-2 sm:px-5 sm:py-3 font-display text-lg font-semibold text-ink sm:text-xl lg:bg-transparent lg:bg-linear-to-r lg:from-white/20 lg:via-white/70 lg:to-[#f7f5f0] lg:flex lg:h-full lg:rounded-none lg:py-0 lg:pl-10 lg:pr-0 lg:[clip-path:var(--packages-c)]">
            {home.packages.button}
            <Arrow className="text-accent transition-transform group-hover:translate-x-1" />
          </Link>
          {hasDownloads && (
            <Link href="/downloads" className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-sand-light px-4 py-2 font-display text-lg font-semibold text-ink sm:px-5 sm:py-3 sm:text-xl lg:absolute lg:bottom-12 lg:left-[24%] lg:bg-white">
              {home.packages.documentsButton}
              <Arrow className="text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </section>

      {/* Quote */}
      {featured && (
        <section className="bg-cream py-14 sm:py-24">
          <Container className="max-sm:px-8 lg:text-center">
            <p className="max-w-4xl lg:mx-auto font-display text-pretty text-lg font-bold leading-[1.6] text-brand-900 sm:text-3xl sm:leading-[1.6]">“{featured.quote}”</p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-accent">
              {home.quote.attribution} {featured.property}, {featured.date}
            </p>
            <ButtonLink href="/reviews" variant="pill" className="mt-10 !bg-sand">{home.quote.button}</ButtonLink>
          </Container>
        </section>
      )}

      <SplashImage photo={photo(home.bottomImage)} />
    </>
  );
}
