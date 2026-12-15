import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getExperiencePage, getExperiences, photo } from "@/content";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SplashImage } from "@/components/SplashImage";
import { Arrow } from "@/components/Arrow";
import { Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getExperiencePage();
  return { title: seo.title, description: seo.description };
}

export default async function ExperiencePage() {
  const [items, copy] = await Promise.all([getExperiences(), getExperiencePage()]);
  return (
    <>
      <PageHero photo={photo(copy.hero.image, copy.hero.mobileImage, copy.hero)} title={copy.hero.title} mobileFit={copy.hero.phoneTitleSize ?? undefined} />
      <section className="pb-8 pt-10 sm:pb-10 sm:pt-12">
        <Container>
          <p className="max-w-[60rem] text-pretty font-display text-lg font-bold leading-[1.5] text-brand-900 sm:text-[1.6rem] sm:leading-[1.5]">
            {/* Keep the last three words together so "on" never ends a line */}
            {copy.intro.replace(/(\S+) (\S+) (\S+)$/, "$1\u00a0$2\u00a0$3")}
          </p>
        </Container>
      </section>
      {items.map((x, i) => (
        <Fragment key={x.slug}>
          <section className={`${i === items.length - 1 ? "pb-12 sm:pb-20" : ""}`}>
            <Container>
              <Link href={`/experience/${x.slug}`} className={`group grid overflow-hidden lg:grid-cols-2 ${i === 0 ? "rounded-t-3xl" : ""} ${i === items.length - 1 ? "rounded-b-3xl" : ""}`}>
                <Photo photo={x.photo} sizes="(min-width:1024px) 50vw, 100vw" className={`min-h-[340px] ${i % 2 ? "lg:order-2" : ""}`} />
                <div className={`flex flex-col justify-center px-5 pb-14 pt-11 sm:p-14 ${["bg-brand-500 text-white", "bg-sand", "bg-brand-500 text-white", "bg-brand-100"][i % 4]}`}>
                  <p className={`mb-3 text-base italic ${i % 4 === 1 || i % 4 === 3 ? "text-accent" : "text-sand"}`}>{x.summary}</p>
                  <h2 className="font-display uppercase tracking-[0.005em] text-2xl font-semibold">{x.title}</h2>
                  <p className="mt-5 max-w-xl text-[0.9375rem] sm:text-[1.125rem] leading-relaxed opacity-90">{x.body[0]}</p>
                  <span className="mt-5 inline-flex items-center gap-3 self-start font-bold underline decoration-transparent decoration-2 underline-offset-[6px] group-hover:decoration-accent">
                    {copy.readMore} <Arrow className="text-2xl text-accent transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Container>
          </section>
        </Fragment>
      ))}

      {/* Full-bleed landscape, straight above the footer */}
      <SplashImage photo={photo(copy.bottomImage)} />
    </>
  );
}
