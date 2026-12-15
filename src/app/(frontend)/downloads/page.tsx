import type { Metadata } from "next";
import Link from "next/link";
import { getDownloads, getDownloadsPage, photo } from "@/content";
import { Arrow } from "@/components/Arrow";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getDownloadsPage();
  return { title: seo.title, description: seo.description };
}

export default async function DownloadsPage() {
  const [copy, items] = await Promise.all([getDownloadsPage(), getDownloads()]);
  return (
    <>
      <PageHero photo={photo(copy.hero.image, copy.hero.mobileImage, copy.hero)} title={copy.hero.title} mobileFit={copy.hero.phoneTitleSize ?? undefined} heightClass="min-h-[50vh]" />
      <section className="bg-sand-light py-12 sm:py-20">
        <Container>
          {copy.intro && (
            <p className="mb-10 max-w-4xl text-pretty font-display text-lg font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5]">{copy.intro}</p>
          )}
          {items.length ? (
            <ul className="grid gap-3">
              {items.map((d) => (
                <li key={d.id}>
                  <Link href={`/downloads/${d.id}`} className="group flex items-center justify-between gap-6 rounded-3xl bg-white p-5 sm:p-8">
                    <span>
                      <span className="block font-display text-xl font-semibold text-brand-900 sm:text-2xl">{d.title}</span>
                      {d.description && <span className="mt-2 block max-w-3xl text-[0.9375rem] leading-relaxed text-ink/80 sm:text-base">{d.description}</span>}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-3 font-bold text-brand-900 underline decoration-transparent decoration-2 underline-offset-[6px] group-hover:decoration-accent">
                      <span className="hidden sm:inline">{copy.viewLabel}</span> <Arrow className="text-2xl text-accent transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-lg text-ink/80">{copy.empty}</p>
          )}
        </Container>
      </section>
    </>
  );
}
