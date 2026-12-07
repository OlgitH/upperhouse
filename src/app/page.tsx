import Link from "next/link";
import { getCottages, getReviews, photos, site } from "@/content";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { AnchorButton } from "@/components/AnchorButton";
import { Reveal } from "@/components/Reveal";
import { SplashImage } from "@/components/SplashImage";
import { Arrow } from "@/components/Arrow";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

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
        tall
        lowered
        heightClass="min-h-[90vh]"
        actions={
          <>
            <AnchorButton href="#cottages" variant="light">The cottages</AnchorButton>
            <ButtonLink href="/spa" variant="light">The spa</ButtonLink>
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
          <p className="col-span-12 font-display text-2xl font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5] lg:col-span-5 lg:w-[calc(100%+3rem)] lg:text-center">
            Two luxury dog-friendly converted barns, a private sauna and spa, and 50 acres of your own hillside to explore.
          </p>
          <div className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:pl-16">
            {cottages.map((c, i) => (
              <Reveal key={c.slug} delay={i * 150}>
                <Link href={`/cottages/${c.slug}`} className="group block h-full overflow-hidden rounded-3xl bg-brand-900 text-white transition-colors hover:bg-brand-800">
                  <Photo photo={c.hero} sizes="(min-width:1024px) 25vw, (min-width:640px) 40vw, 100vw" className="aspect-[4/3]" />
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display uppercase tracking-[0.005em] text-lg font-semibold">{c.name}</h3>
                    <span className="mt-4 inline-block rounded-full bg-sand px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink group-hover:bg-white">
                      View &amp; check dates <Arrow className="ml-1" />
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
          <p className="mt-6 max-w-lg text-base leading-relaxed">
            A custom-built Finnish sauna for up to four, a lounger room with floor-to-ceiling valley views,
            and local therapists for massage, reflexology, reiki, yoga, dance and pilates.
          </p>
          <ButtonLink href="/spa" variant="blue" className="mt-8 self-start">See the spa</ButtonLink>
        </div>
      </section>

      {/* Quote */}
      {featured && (
        <section className="bg-cream py-24">
          <Container className="max-w-4xl text-center">
            <p className="font-display text-balance text-2xl font-bold leading-[1.6] text-brand-900 sm:text-3xl sm:leading-[1.6]">“{featured.quote}”</p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-accent">
              Guest at {featured.property}, {featured.date}
            </p>
            <ButtonLink href="/reviews" variant="blue" className="mt-10">Read all reviews</ButtonLink>
          </Container>
        </section>
      )}

      {/* Experience strip */}
      <section className="grid md:grid-cols-3">
        {[
          { t: "Walk", d: "Black Mountains & Offa’s Dyke from the door", p: photos.walkBlackMountains },
          { t: "Stargaze", d: "International Dark Sky skies", p: photos.aurora },
          { t: "Explore", d: "Hay-on-Wye, Abergavenny & the Marches", p: photos.riverWye },
        ].map((x) => (
          <Link key={x.t} href="/experience" className="group relative block">
            <Photo photo={x.p} sizes="(min-width:768px) 33vw, 100vw" className="aspect-square md:aspect-[4/5]" />
            <div className="absolute inset-x-0 bottom-0 bg-brand-900 p-6 text-white transition-colors group-hover:bg-accent group-hover:text-white">
              <p className="font-display uppercase tracking-[0.005em] text-xl font-semibold">{x.t}</p>
              <p className="mt-1 text-sm opacity-80">{x.d}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Intro */}
      <section className="pb-0 pt-24 lg:pb-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold leading-snug text-brand-900 sm:text-3xl">
              {site.tagline}
            </h2>
            <div className="mt-8 space-y-5 text-[1.125rem] leading-relaxed text-ink/85">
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
            <ButtonLink href="/experience" variant="blue" className="mt-10">Discover the area</ButtonLink>
          </div>
          {/* On mobile the photo runs edge to edge and sits straight against the full-width photo below it */}
          <Photo photo={photos.barnExterior} sizes="(min-width:1024px) 50vw, 100vw" className="-mx-4 aspect-[4/5] sm:-mx-8 lg:mx-0" />
        </Container>
      </section>

      {/* Packages */}
      <section className="bg-sand py-20 text-ink">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl">Stay packages for special occasions.</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed">
              Anniversary, Valentine’s, birthday or honeymoon stays, and spa and therapy packages to help you
              revive. Take a look at what’s on offer, or tell us what you have in mind.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/packages" variant="blue">See packages</ButtonLink>
          </div>
        </Container>
      </section>

      <SplashImage photo={photos.patioView} />
    </>
  );
}
