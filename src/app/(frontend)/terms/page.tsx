import type { Metadata } from "next";
import { getTermsPage, paragraphs } from "@/content";
import { Container } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getTermsPage();
  return { title: seo.title, description: seo.description };
}

export default async function TermsPage() {
  const { title, clauses } = await getTermsPage();
  return (
    <section className="pb-16 pt-32 sm:pb-24 sm:pt-44">
      <Container>
        <h1 className="font-display text-3xl font-bold uppercase leading-tight text-brand-900 sm:text-5xl">{title}</h1>
        <span aria-hidden className="mt-6 block h-1 w-14 bg-accent" />
        <div className="mt-10 max-w-3xl space-y-6 text-[0.9375rem] leading-relaxed text-ink/85 sm:text-[1.0625rem]">
          {(clauses ?? []).map((c) => (
            <div key={c.id} className="space-y-3">
              {paragraphs(c.text).map((para, i) => (
                <p key={i}>{i === 0 && c.heading ? <strong className="font-bold text-brand-900">{c.heading}: </strong> : null}{para}</p>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
