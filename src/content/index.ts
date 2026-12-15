/** Content access layer. Every page reads from Payload through these functions. */
import config from "@payload-config";
import { draftMode } from "next/headers";
import { getPayload, type Where } from "payload";
import { cache } from "react";
import type { Cottage as CottageDoc, Experience as ExperienceDoc, Media } from "@/payload-types";
import { getGoogleBookedRanges } from "./google-calendar";
import { lines, paragraphs } from "./text";
import type { BookedRange, Cottage, Experience, Photo, Review } from "./types";

export * from "./text";
export type * from "./types";

const payload = () => getPayload({ config });

/** True while an editor is previewing. Outside a page request (e.g. at build time) it is always false. */
const isDraft = async () => {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
};

/** Everything an editor needs when previewing; only published documents for everyone else. */
const visible = async () => {
  const draft = await isDraft();
  const where: Where = draft ? {} : { _status: { equals: "published" } };
  return { draft, where };
};

export function photo(media: number | Media | null | undefined, mobile?: number | Media | null, place?: { positionX?: number | null; positionY?: number | null }): Photo {
  // Only possible if an image in use is deleted in the admin.
  if (!media || typeof media === "number") return { src: "/api/media/file/missing", alt: "" };
  // A position set on the page overrides the photo's own focal point.
  const custom = place && (place.positionX != null || place.positionY != null) ? `${place.positionX ?? media.focalX ?? 50}% ${place.positionY ?? media.focalY ?? 50}%` : undefined;
  return {
    src: media.url ?? "",
    alt: media.alt,
    focus: custom ?? `${media.focalX ?? 50}% ${media.focalY ?? 50}%`,
    mobileFocus: custom ?? media.mobileFocus ?? undefined,
    mobileSrc: mobile && typeof mobile !== "number" ? (mobile.url ?? undefined) : undefined,
  };
}

/* ---------- page and settings globals ---------- */
const global = <S extends Parameters<Awaited<ReturnType<typeof payload>>["findGlobal"]>[0]["slug"]>(slug: S) =>
  cache(async () => (await payload()).findGlobal({ slug, depth: 2, draft: await isDraft() }));

export const getSettings = global("settings");
export const getHome = global("home");
export const getCottagePages = global("cottage-pages");
export const getExperiencePage = global("experience-page");
export const getSpaPage = global("spa-page");
export const getPackagesPage = global("packages-page");
export const getLocationPage = global("location-page");
export const getReviewsPage = global("reviews-page");
export const getContactPage = global("contact-page");
export const getTermsPage = global("terms-page");
export const getDownloadsPage = global("downloads-page");

/** Uploaded PDFs, in the order set in the admin. */
export const getDownloads = cache(async () => {
  const { docs } = await (await payload()).find({ collection: "downloads", sort: "_order", pagination: false, depth: 0 });
  return docs.filter((d) => d.url);
});

/** The same file address, but asking the browser to save it instead of showing it (Blob storage needs ?download=1). */
export const downloadHref = (url: string) => (/^https?:\/\//.test(url) ? `${url}${url.includes("?") ? "&" : "?"}download=1` : url);

/* ---------- collections ---------- */
const toCottage = (c: CottageDoc): Cottage => ({
  id: c.id,
  slug: c.slug,
  name: c.name,
  menuNote: c.menuNote,
  strapline: c.strapline,
  sleeps: c.sleeps,
  sleepsExtra: c.sleepsExtra,
  bedrooms: c.bedrooms,
  bathrooms: c.bathrooms,
  dogs: c.dogs,
  hero: photo(c.hero, c.heroMobile, { positionX: c.heroPositionX, positionY: c.heroPositionY }),
  card: photo(c.card),
  phoneTitleSize: c.phoneTitleSize ?? undefined,
  gallery: c.gallery.map((m) => photo(m)),
  splash: c.splash.map((m) => photo(m)),
  intro: paragraphs(c.intro),
  layout: (c.layout ?? []).map((b) => ({ title: b.title, items: lines(b.items) })),
  facilities: (c.facilities ?? []).map((col) => lines(col.items)),
  outdoor: lines(c.outdoor),
  accessibility: lines(c.accessibility),
  floorPlan: { image: photo(c.floorPlan.image), heading: c.floorPlan.heading, intro: c.floorPlan.intro },
  rates: (c.rates ?? []).map(({ nights, low, mid, high }) => ({ nights, low, mid, high })),
});

const toExperience = (x: ExperienceDoc): Experience => ({
  slug: x.slug,
  title: x.title,
  summary: x.summary,
  body: paragraphs(x.body),
  photo: photo(x.photo),
  gallery: (x.gallery ?? []).slice(0, 3).map((m) => photo(m)),
  links: (x.links ?? []).map(({ label, href }) => ({ label, href })),
});

export const getCottages = cache(async () => {
  const { docs } = await (await payload()).find({ collection: "cottages", sort: "_order", pagination: false, depth: 1, ...(await visible()) });
  return docs.map(toCottage);
});

export const getCottage = async (slug: string) => (await getCottages()).find((c) => c.slug === slug);

export const getExperiences = cache(async () => {
  const { docs } = await (await payload()).find({ collection: "experiences", sort: "_order", pagination: false, depth: 1, ...(await visible()) });
  return docs.map(toExperience);
});

export const getExperience = async (slug: string) => (await getExperiences()).find((x) => x.slug === slug);

export const getReviews = cache(async (): Promise<Review[]> => {
  const { docs } = await (await payload()).find({ collection: "reviews", sort: "_order", pagination: false, depth: 1, ...(await visible()) });
  return docs.map((r) => {
    const { comfort, cleanliness, equipment, location } = r.ratings ?? {};
    return {
      id: r.id,
      property: typeof r.cottage === "object" ? r.cottage.name : "",
      date: r.date,
      quote: r.quote,
      ratings: comfort && cleanliness && equipment && location ? { comfort, cleanliness, equipment, location } : undefined,
    };
  });
});

/** Dates booked in the cottage's Google Calendar, plus any added under Booked dates in the admin. */
export async function getBookedRanges({ id, slug }: Pick<Cottage, "id" | "slug">): Promise<BookedRange[]> {
  const google = getGoogleBookedRanges(slug);
  const { docs } = await (await payload()).find({
    collection: "bookings",
    where: { cottage: { equals: id } },
    pagination: false,
    depth: 0,
  });
  // Only the dates leave the server; guest names stay in the admin.
  return [...(await google), ...docs.map((b) => ({ from: b.from.slice(0, 10), to: b.to.slice(0, 10) }))];
}
