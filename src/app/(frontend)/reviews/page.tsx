import type { Metadata } from "next";
import { getCottages, getReviews, getReviewsPage, photo } from "@/content";
import { PageHero } from "@/components/PageHero";
import { ReviewsGrid } from "@/components/ReviewsGrid";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getReviewsPage();
  return { title: seo.title, description: seo.description };
}

export default async function ReviewsPage() {
  const [reviews, cottages, copy] = await Promise.all([getReviews(), getCottages(), getReviewsPage()]);
  return (
    <>
      <PageHero photo={photo(copy.hero.image, copy.hero.mobileImage, copy.hero)} title={copy.hero.title} mobileFit={copy.hero.phoneTitleSize ?? undefined} />
      <section className="pb-12 sm:pb-20 pt-10 sm:pt-24">
        <ReviewsGrid reviews={reviews} allLabel={copy.allFilter} cottages={cottages.map((c) => c.name)} />
      </section>
    </>
  );
}
