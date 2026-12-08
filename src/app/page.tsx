import Link from "next/link";
import type { CSSProperties } from "react";
import { getCottages, getReviews, photos, site } from "@/content";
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
  const [cottages, reviews] = await Promise.all([getCottages(), getReviews()]);
  const featured = reviews.find((r) => r.ratings && r.property === "Black Hill Barn") ?? reviews[0];

  return (
    <>
      <PageHero
        photo={photos.blackHill}
        position="50% 0%"
        mobilePosition="50% 0%"
        title="Tranquility & Revival on a Mountainside Retreat"
        mobileFit={9.8}
        tall
        lowered
        heightClass="min-h-[90vh]"
        actions={
          <>
            <AnchorButton href="#cottages" variant="heroPill">The cottages</AnchorButton>
            <ButtonLink href="/spa" variant="heroPill">The spa</ButtonLink>
          </>
        }
        mobileActions={
          <>
            <AnchorButton href="#cottages" variant="heroBar">The cottages <Arrow className="text-accent" /></AnchorButton>
            <ButtonLink href="/spa" variant="heroBar">The spa <Arrow className="text-accent" /></ButtonLink>
          </>
        }
      />

      {/* Cottages and intro in one white section: intro text on the left (columns 1-5), two thumbnail cards on the right (columns 6-12), in a wider container */}
      <section id="cottages" className="bg-haze py-10 sm:py-14">
        <div className="mx-auto grid w-full max-w-[96rem] grid-cols-12 items-center gap-x-8 gap-y-10 px-4 sm:px-8">
          <p className="col-span-12 font-display text-lg font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5] lg:col-span-5 lg:w-[calc(100%+3rem)]">
            Two luxury dog-friendly converted barns, a private sauna and spa, and 50 acres of your own hillside to explore.
          </p>
          <div className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:pl-16">
            {cottages.map((c, i) => (
              <Reveal key={c.slug} delay={i * 150}>
                <Link href={`/cottages/${c.slug}`} className="group block h-full overflow-hidden rounded-3xl bg-brand-900 text-white transition-colors hover:bg-brand-800">
                  <Photo photo={c.card ?? c.hero} sizes="(min-width:1024px) 25vw, (min-width:640px) 40vw, 100vw" className="aspect-[4/3] [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover:[&_img]:scale-110 motion-reduce:[&_img]:transition-none" />
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display uppercase tracking-[0.005em] text-lg font-semibold">{c.name}</h3>
                    <span className="mt-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-sand">
                      View &amp; check dates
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
        <Photo photo={photos.spa} sizes="(min-width:1024px) 50vw, 100vw" className="min-h-[420px]" />
        <div className="flex flex-col justify-center bg-sand p-8 text-ink sm:p-16">
          <Eyebrow>Sauna &amp; spa</Eyebrow>
          <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl">Slow. Gaze. Breathe. Steam.</h2>
          <p className="mt-6 max-w-lg text-[0.9375rem] sm:text-base leading-relaxed">
            A custom-built Finnish sauna for up to four, a lounger room with floor-to-ceiling valley views,
            and local therapists for massage, reflexology, reiki, yoga, dance and pilates.
          </p>
          <ButtonLink href="/spa" variant="pill" className="mt-8 self-start">See the spa</ButtonLink>
        </div>
      </section>

      {/* Intro */}
      <section className="pb-0 pt-14 sm:pt-24 lg:pb-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold leading-snug text-brand-900 sm:text-3xl">
              {site.tagline}
            </h2>
            <div className="mt-8 space-y-5 text-[0.9375rem] sm:text-[1.125rem] leading-relaxed text-ink/85">
              <p>
                Arriving at Upper House Cottages, the spirit of this unique location transports you into a
                different world, where the past meets the present. The views take your breath away. You
                immediately feel a sense of calm.
              </p>
              <p>
                High on Black Hill, the landmark that forms the border between Wales and Herefordshire
                overlooking the Monnow Valley, it is a retreat to escape in style and comfort. Contemporary
                interiors are set in traditional stone barns. Landscaped gardens and terraces nestled in 50
                acres of woods and grazing farmland with ancient springs, old drovers’ roads and a Bronze
                Age tumulus.
              </p>
              <p>
                A retreat offering endless opportunities for exploration, adventure and enrichment for both
                you and your dogs. Beneath some of the darkest skies in Wales, with the Black Mountains and
                Offa’s Dyke Path on your doorstep and the Rivers Wye and Monnow nearby, a wonderful
                landscape awaits to be discovered on foot, by bike or in canoe.
              </p>
              <p>
                A 20-minute drive away, the world famous book town of Hay-on-Wye awaits, renowned for its
                independent bookshops, artisan crafts and vibrant markets; discover local culinary delights
                in the country and gastropubs a few miles away.
              </p>
            </div>
            <ButtonLink href="/experience" variant="pill" className="mt-10 !bg-sand">Discover the area</ButtonLink>
          </div>
          {/* On mobile the photo runs edge to edge and sits straight against the full-width photo below it */}
          <Photo photo={photos.cottagesFromCarPark} sizes="(min-width:1024px) 50vw, 100vw" className="-mx-4 aspect-[4/3] sm:-mx-8 lg:mx-0" />
        </Container>
      </section>

      {/* Experience strip */}
      <section className="grid md:grid-cols-3">
        {[
          { t: "Walk", d: "Black Mountains & Offa’s Dyke from the door", p: photos.walkBlackMountains, href: "/experience/walking" },
          { t: "Stargaze", d: "International Dark Sky skies", p: photos.aurora, href: "/experience/stargazing" },
          { t: "Explore", d: "Hay-on-Wye, Abergavenny & the Marches", p: photos.riverWye, href: "/experience/craswall" },
        ].map((x) => (
          <Link key={x.t} href={x.href} className="group relative block">
            <Photo photo={x.p} sizes="(min-width:768px) 33vw, 100vw" className="aspect-square md:aspect-[4/5]" />
            <div className="absolute inset-x-0 bottom-0 bg-brand-900 p-6 text-white transition-colors group-hover:bg-accent group-hover:text-white">
              <p className="font-display uppercase tracking-[0.005em] text-xl font-semibold">{x.t}</p>
              <p className="mt-1 text-sm opacity-80">{x.d}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Packages: the greige "C", washed out towards its curved edge, bleeds off the top, bottom and right of the sand band. On mobile there is no shape, just a light sand pill button under the text. */}
      <section className="relative bg-sand text-ink">
        <Container className="pb-8 pt-10 sm:pt-16 lg:py-24">
          <div className="lg:w-[58%]">
            <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl">Stay packages for special occasions.</h2>
            <p className="mt-6 max-w-xl text-[0.9375rem] sm:text-base leading-relaxed">
              Anniversary, Valentine’s, birthday or honeymoon stays, and spa and therapy packages to help you
              revive. Take a look at what’s on offer, or tell us what you have in mind.
            </p>
          </div>
        </Container>
        <div className="relative px-4 pb-10 sm:pb-16 sm:px-8 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[36%] lg:p-0">
          {/* A second, fainter copy of the shape behind, shifted to the left */}
          <span aria-hidden style={{ clipPath: PACKAGES_C }} className="absolute inset-y-0 -left-20 right-0 hidden bg-linear-to-r from-[#cdc8ba]/30 via-[#cdc8ba]/60 to-[#cdc8ba]/75 lg:block" />
          <Link href="/packages" style={{ "--packages-c": PACKAGES_C } as CSSProperties} className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-sand-light px-4 py-2 sm:px-5 sm:py-3 font-display text-lg font-semibold text-ink sm:text-xl lg:bg-transparent lg:bg-linear-to-r lg:from-white/20 lg:via-white/70 lg:to-[#f7f5f0] lg:flex lg:h-full lg:rounded-none lg:py-0 lg:pl-10 lg:pr-0 lg:[clip-path:var(--packages-c)]">
            See packages
            <Arrow className="text-accent transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Quote */}
      {featured && (
        <section className="bg-cream py-14 sm:py-24">
          <Container className="max-sm:px-8 lg:text-center">
            <p className="max-w-4xl lg:mx-auto font-display text-pretty text-lg font-bold leading-[1.6] text-brand-900 sm:text-3xl sm:leading-[1.6]">“{featured.quote}”</p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-accent">
              Guest at {featured.property}, {featured.date}
            </p>
            <ButtonLink href="/reviews" variant="pill" className="mt-10 !bg-sand">Read all reviews</ButtonLink>
          </Container>
        </section>
      )}

      <SplashImage photo={photos.patioView} />
    </>
  );
}
