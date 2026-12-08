import type { CollectionConfig } from "payload";
import path from "path";
import { fileURLToPath } from "url";
import { area, group, image, lines, paragraphs, text } from "./fields";
import { drafts, previewUrl } from "./drafts";
import { revalidateSite } from "./revalidate";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/** Longest side of a stored photo, in pixels: enough for a full-width image on a large screen. */
const MAX_EDGE = 2400;

const revalidating: CollectionConfig["hooks"] = {
  afterChange: [({ context }) => revalidateSite({ context })],
  afterDelete: [({ context }) => revalidateSite({ context })],
};

const slug = text("slug", "Web address", {
  unique: true,
  index: true,
  admin: { position: "sidebar", description: "Lower case with hyphens. Changing it breaks existing links to this page." },
});

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email", group: "Admin" },
  fields: [],
};

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Image", plural: "Images" },
  access: { read: () => true },
  admin: { group: "Content", description: "JPG, PNG, WebP or SVG. Large photos are shrunk automatically. Use JPG for photos." },
  hooks: revalidating,
  upload: {
    staticDir: path.resolve(dirname, "../../media"),
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/svg+xml"],
    focalPoint: true,
    // Photos are shrunk on upload, and only the smaller copy is kept, to save storage.
    resizeOptions: { width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true },
  },
  fields: [
    text("alt", "Description", { admin: { description: "Describes the photo for screen readers and search engines." } }),
    text("mobileFocus", "Phone crop position", {
      required: false,
      admin: { description: "Optional, e.g. 15% 80%. Leave empty to use the focal point." },
    }),
  ],
};

export const Cottages: CollectionConfig = {
  slug: "cottages",
  orderable: true,
  admin: { useAsTitle: "name", group: "Content", preview: (doc) => previewUrl(`/cottages/${doc.slug}`) },
  // A few past versions are kept, enough to undo a mistake without filling the database.
  versions: { ...drafts, maxPerDoc: 10 },
  hooks: revalidating,
  fields: [
    slug,
    {
      type: "tabs",
      tabs: [
        {
          label: "Overview",
          fields: [
            text("name"),
            text("menuNote", "Note under the name in the menu"),
            area("strapline"),
            { name: "sleeps", type: "number", required: true, min: 1 },
            { name: "sleepsExtra", type: "number", required: true, min: 0, label: "Extra guests by arrangement" },
            text("bedrooms"),
            text("bathrooms"),
            text("dogs"),
            paragraphs("intro", "Description"),
          ],
        },
        {
          label: "Photos",
          fields: [
            image("hero", "Top of page"),
            image("card", "Photo for cards and menu"),
            image("gallery", "Gallery (living, kitchen, bedroom, bathroom)", { hasMany: true }),
            image("splash", "Full-width photos (first sits above the calendar)", { hasMany: true }),
            { name: "phoneTitleSize", type: "number", label: "Heading size on phones", admin: { description: "Advanced. A smaller number gives bigger text." } },
          ],
        },
        {
          label: "Features",
          fields: [
            { name: "layout", type: "array", label: "Floors", fields: [text("title"), lines("items")] },
            { name: "facilities", type: "array", label: "Facilities (one entry per column)", maxRows: 3, fields: [lines("items")] },
            lines("outdoor", "Outdoor living"),
            lines("accessibility"),
            group("floorPlan", [image("image"), text("heading"), area("intro")]),
          ],
        },
        {
          label: "Rates",
          fields: [
            {
              name: "rates",
              type: "array",
              fields: [
                {
                  type: "row",
                  fields: ["nights", "low", "mid", "high"].map((name) => ({ name, type: "number" as const, required: true })),
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const Experiences: CollectionConfig = {
  slug: "experiences",
  orderable: true,
  admin: { useAsTitle: "title", group: "Content", preview: (doc) => previewUrl(`/experience/${doc.slug}`) },
  versions: { ...drafts, maxPerDoc: 10 },
  hooks: revalidating,
  fields: [
    slug,
    text("title"),
    text("summary"),
    paragraphs("body"),
    image("photo"),
    { name: "links", type: "array", label: "Website links", fields: [text("label"), text("href", "Web address")] },
  ],
};

export const Reviews: CollectionConfig = {
  slug: "reviews",
  orderable: true,
  admin: { useAsTitle: "quote", defaultColumns: ["quote", "cottage", "date", "_status"], group: "Content", preview: () => previewUrl("/reviews") },
  versions: { ...drafts, maxPerDoc: 10 },
  hooks: revalidating,
  fields: [
    { name: "cottage", type: "relationship", relationTo: "cottages", required: true },
    text("date", "Date (e.g. October 2026)"),
    area("quote"),
    {
      name: "ratings",
      type: "group",
      admin: { description: "Optional. Fill in all four or none." },
      fields: ["comfort", "cleanliness", "equipment", "location"].map((name) => ({ name, type: "number" as const, min: 1, max: 5 })),
    },
  ],
};

const day = { date: { pickerAppearance: "dayOnly" as const, displayFormat: "d MMM yyyy" } };

export const Bookings: CollectionConfig = {
  slug: "bookings",
  labels: { singular: "Booked dates", plural: "Booked dates" },
  admin: {
    useAsTitle: "guest",
    defaultColumns: ["guest", "cottage", "from", "to"],
    group: "Bookings",
    description: "Google Calendar bookings show on the website automatically. Only add dates here that are not in Google Calendar. Guest names are never shown publicly.",
  },
  hooks: revalidating,
  fields: [
    { name: "cottage", type: "relationship", relationTo: "cottages", required: true },
    { name: "from", type: "date", required: true, label: "Arrival", admin: day },
    {
      name: "to",
      type: "date",
      required: true,
      label: "Departure",
      admin: day,
      validate: (value: unknown, { siblingData }: { siblingData: unknown }) => {
        const from = (siblingData as { from?: string }).from;
        if (!value) return "Please choose a departure date.";
        return !from || new Date(value as string) > new Date(from) || "Departure must be after arrival.";
      },
    },
    text("guest", "Guest name or note", { required: false }),
  ],
};

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "cottage", "arrival", "emailed", "createdAt"],
    group: "Bookings",
    description: "Every request sent from the website booking form.",
  },
  fields: [
    text("name"),
    text("email"),
    text("cottage"),
    text("arrival"),
    text("departure"),
    area("details"),
    { name: "emailed", type: "checkbox", defaultValue: false, label: "Notification email sent" },
  ],
};
