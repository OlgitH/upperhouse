import { photos } from "./photos";

export const site = {
  name: "Upper House & Spa",
  tagline: "Immerse yourself in nature and unwind in total peace on this unique country estate with adventure and an array of experiences on your doorstep.",
  description:
    "Two luxury converted barns and a private sauna and spa, high on Black Hill in Craswall near Hay-on-Wye, on the Herefordshire and Wales border.",
  address: ["Upper House & Spa", "Craswall", "Herefordshire", "HR2 0PN"],
  phone: "07871 766500",
  phoneHref: "tel:+447871766500",
  email: "upperhousefarmuk@gmail.com",
  what3words: "rigs.bumps.pothole",
  /** From the original site's geo metadata (Craswall, HR2 0PN). */
  coords: { lat: 52.013271, lng: -3.041781 },
  host: "Marnie Black",
  /** Link to the editable packages document (Word/Google Doc). Leave empty to hide the button until it exists. */
  packagesDocUrl: "",
};

export const nav = [
  { label: "Cottages", href: "/cottages", children: [
    { label: "Starlight Cottage", href: "/cottages/starlight-cottage", note: "Sleeps 2 · retreat for one or two", photo: photos.starlightExterior },
    { label: "Black Hill Barn", href: "/cottages/black-hill-barn", note: "Sleeps 4 · family barn", photo: photos.barnExterior },
  ] },
  { label: "Experience", href: "/experience" },
  { label: "Spa", href: "/spa" },
  { label: "Reviews", href: "/reviews" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
] as const;
