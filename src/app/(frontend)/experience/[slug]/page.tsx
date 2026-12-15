import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getExperience, getExperiencePage, getExperiences } from "@/content";
import { Arrow } from "@/components/Arrow";
import { Carousel } from "@/components/Carousel";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export async function generateStaticParams() {
  return (await getExperiences()).map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experience/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = await getExperience(slug);
  return x ? { title: x.title, description: x.summary } : {};
}

export default async function ExperienceDetailPage({ params }: PageProps<"/experience/[slug]">) {
  const { slug } = await params;
  const experience = await getExperience(slug);
  if (!experience) notFound();

  const others = (await getExperiences()).filter((x) => x.slug !== slug);
  const { detail } = await getExperiencePage();

  return (
    <>
      <PageHero photo={experience.photo} position={experience.photo.focus} title={experience.title} />

      <section className="py-14 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div className="space-y-5 text-[0.9375rem] sm:text-[1.125rem] leading-relaxed text-ink/85">
            <p className="font-display text-pretty text-lg font-bold leading-[1.5] text-brand-900 sm:text-3xl sm:leading-[1.5]">{experience.summary}</p>
            {experience.body.map((p) => <p key={p}>{p}</p>)}
            <ButtonLink href="/experience" variant="pill" className="!mt-10 !bg-sand">{detail.allButton}</ButtonLink>
          </div>
          {(experience.gallery.length > 0 || experience.links.length > 0) && (
            <div className="space-y-6 self-start">
              {experience.gallery.length > 0 && <Carousel photos={experience.gallery} />}
              {experience.links.length > 0 && (
                <aside className="rounded-3xl bg-sand p-5 text-ink sm:p-10">
                  <Eyebrow>{detail.moreInfo}</Eyebrow>
                  <ul className="space-y-4">
                    {experience.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-bold underline decoration-transparent decoration-2 underline-offset-[6px] hover:decoration-accent">
                          {l.label} <Arrow className="shrink-0 text-accent" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          )}
        </Container>
      </section>

      <section className="bg-brand-900 py-10 text-white sm:py-16">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="w-full font-display text-xl font-semibold">{detail.moreHeading}</p>
          {others.map((x) => (
            <Link key={x.slug} href={`/experience/${x.slug}`} className="group inline-flex items-center gap-3 font-bold hover:text-sand">
              {x.title}
              <Arrow className="text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </Container>
      </section>
    </>
  );
}
