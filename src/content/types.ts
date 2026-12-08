/**
 * Content types. These mirror the Payload collections we expect to create
 * later (Cottages, Reviews, Experiences, Pages) so migrating is a matter of
 * replacing the getters in ./index.ts, not touching components.
 */

export type Photo = {
  src: string;
  alt: string;
  /** Optional CSS object-position, e.g. "50% 30%" */
  focus?: string;
};

export type RateRow = {
  nights: number;
  low: number;
  mid: number;
  high: number;
};

export type Cottage = {
  slug: "starlight-cottage" | "black-hill-barn";
  name: string;
  strapline: string;
  audience: string;
  sleeps: number;
  sleepsExtra: number;
  bedrooms: string;
  bathrooms: string;
  hero: Photo;
  /** Photo of the cottage itself for cards and listings, where it differs from the page hero. */
  card?: Photo;
  /** Hero photo position (CSS object-position) on desktop / mobile. */
  heroPosition?: string;
  heroMobilePosition?: string;
  /** Phone heading size, see PageHero `mobileFit`. */
  heroTitleFit?: number;
  gallery: Photo[];
  /** Full-bleed splash photos placed down the page (availability sits after the first). */
  splash: Photo[];
  intro: string[];
  layout: { title: string; items: string[] }[];
  /** Facilities & features, grouped into columns (shown as three columns on desktop). */
  facilities: string[][];
  outdoor: string[];
  /** Access notes (steps, paths) shown on the cottage page. */
  accessibility: string[];
  floorPlan: { src: string; alt: string; heading: string; intro: string };
  /** Price per stay (GBP), keyed by length of stay. */
  rates: RateRow[];
};

export type Review = {
  property: "Starlight Cottage" | "Black Hill Barn";
  date: string;
  quote: string;
  ratings?: { comfort: number; cleanliness: number; equipment: number; location: number };
};

export type Experience = {
  /** URL segment: /experience/[slug] */
  slug: string;
  title: string;
  summary: string;
  body: string[];
  photo: Photo;
  /** Outside websites listed on the experience’s own page. */
  links?: { label: string; href: string }[];
};

export type BookedRange = {
  /** First occupied night (check-in day), YYYY-MM-DD */
  from: string;
  /** Check-out day, YYYY-MM-DD. The night before it is the last occupied night. */
  to: string;
};
