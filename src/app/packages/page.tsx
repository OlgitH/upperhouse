import type { Metadata } from "next";
import { photos, site } from "@/content";
import { OptionalExtras } from "@/components/OptionalExtras";
import { PageHero } from "@/components/PageHero";
import { SplashImage } from "@/components/SplashImage";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Stay packages",
  description: "Special occasion, spa and therapy packages at Upper House & Spa, Craswall.",
};

const groups = [
  {
    title: "Special occasions",
    items: ["Anniversary", "Valentine’s", "Birthday", "Honeymoon"],
    text: "Mark the moment with a stay built around it, with the cottage, sauna and a few thoughtful touches arranged for you.",
    tone: "bg-brand-500 text-white",
  },
  {
    title: "Spa & therapy",
    items: ["Spa packages", "Therapy packages"],
    text: "Combine your stay with the sauna and treatments from our local therapists, to slow down and revive.",
    tone: "bg-sand text-ink",
  },
];

export default function PackagesPage() {
  return (
    <>
      <PageHero photo={photos.spaTerrace} title="Stay packages." mobileFit={9.8} introLeft>
        Special occasions, spa days and therapy breaks, arranged around your stay.
      </PageHero>

      <section className="pb-12 sm:pb-20">
        <Container className="grid gap-4 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title} className={`rounded-3xl p-4 sm:p-10 ${g.tone}`}>
              <h2 className="font-display text-2xl font-semibold uppercase tracking-[0.005em]">{g.title}</h2>
              <p className="mt-4 leading-relaxed opacity-90">{g.text}</p>
              <ul className="mt-6 space-y-2 text-[0.9375rem] sm:text-lg font-semibold">
                {g.items.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-cream pb-12 sm:pb-20">
        <Container className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-white p-4 sm:p-10">
          <div>
            <h2 className="font-display text-xl font-semibold text-brand-900 sm:text-2xl">Current packages &amp; prices</h2>
            <p className="mt-3 max-w-xl text-[0.9375rem] sm:text-base leading-relaxed">
              Full details are kept in one document so they are always up to date. Or email us and we’ll tailor a package to your stay.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {site.packagesDocUrl && (
              <ButtonLink href={site.packagesDocUrl} target="_blank" rel="noreferrer">View packages</ButtonLink>
            )}
            <ButtonLink href={`mailto:${site.email}?subject=Stay%20packages`} variant="pill" className="!bg-ink !text-white">Email us</ButtonLink>
          </div>
        </Container>
      </section>

      <OptionalExtras hideEyebrow />
      <SplashImage photo={photos.valleyHeather} />
    </>
  );
}
