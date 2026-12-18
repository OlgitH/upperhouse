import type { MetadataRoute } from "next";
import { getCottages, getExperiences } from "@/content";

// The address visitors end up on: the bare domain redirects to www.
const SITE = "https://www.upperhouseandspa.co.uk";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cottages, experiences] = await Promise.all([getCottages(), getExperiences()]);
  const paths = [
    "",
    "/cottages",
    ...cottages.map((c) => `/cottages/${c.slug}`),
    "/spa",
    "/packages",
    "/experience",
    ...experiences.map((x) => `/experience/${x.slug}`),
    "/location",
    "/reviews",
    "/contact",
    "/downloads",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${SITE}${path}` }));
}
