/** The shapes the components use. ./index.ts maps Payload documents onto them. */

export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position, from the image's focal point in the admin. */
  focus?: string;
  /** CSS object-position on phones, if it differs. */
  mobileFocus?: string;
  /** A different image to show on phones, if one is set. */
  mobileSrc?: string;
};

export type RateRow = { nights: number; low: number; mid: number; high: number };

export type Cottage = {
  id: number;
  slug: string;
  name: string;
  menuNote: string;
  strapline: string;
  sleeps: number;
  sleepsExtra: number;
  bedrooms: string;
  bathrooms: string;
  dogs: string;
  hero: Photo;
  card: Photo;
  phoneTitleSize?: number;
  gallery: Photo[];
  /** Full-bleed splash photos placed down the page (availability sits after the first). */
  splash: Photo[];
  intro: string[];
  layout: { title: string; items: string[] }[];
  /** Facilities & features, grouped into columns. */
  facilities: string[][];
  outdoor: string[];
  accessibility: string[];
  floorPlan: { image: Photo; heading: string; intro: string };
  rates: RateRow[];
};

export type Review = {
  id: number;
  property: string;
  date: string;
  quote: string;
  ratings?: { comfort: number; cleanliness: number; equipment: number; location: number };
};

export type Experience = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  photo: Photo;
  /** Up to three photos shown as a carousel on the experience page. */
  gallery: Photo[];
  links: { label: string; href: string }[];
};

export type BookedRange = {
  /** First occupied night (check-in day), YYYY-MM-DD */
  from: string;
  /** Check-out day, YYYY-MM-DD. The night before it is the last occupied night. */
  to: string;
};
