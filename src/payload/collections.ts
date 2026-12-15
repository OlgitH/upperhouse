import type { Access, CollectionConfig } from "payload";
import path from "path";
import { fileURLToPath } from "url";
import { area, group, image, imagePosition, lines, mobileImage, paragraphs, text, titleSize } from "./fields";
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

const isAdmin = (user: unknown) => (user as { role?: string } | null)?.role === "admin";

/** Admins manage everyone. Editors can only see and change their own account. */
const adminOrSelf: Access = ({ req: { user } }) => (!user ? false : isAdmin(user) || { id: { equals: user.id } });

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email", group: "Admin", defaultColumns: ["email", "role"] },
  access: {
    create: ({ req }) => isAdmin(req.user),
    read: adminOrSelf,
    update: adminOrSelf,
    unlock: ({ req }) => isAdmin(req.user),
    // Not your own account, so there is always an admin left.
    delete: ({ req }) => isAdmin(req.user) && { id: { not_equals: req.user!.id } },
  },
  hooks: {
    beforeChange: [
      // The very first account, made on the "create first user" screen, is an admin.
      async ({ data, operation, req }) => {
        if (operation === "create" && (await req.payload.count({ collection: "users", req })).totalDocs === 0) data.role = "admin";
        return data;
      },
    ],
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      options: [
        { label: "Admin: everything, including users", value: "admin" },
        { label: "Editor: the website and bookings, and their own password", value: "editor" },
      ],
      // Only an admin sets roles, and not their own.
      access: {
        create: ({ req }) => isAdmin(req.user),
        update: ({ req, id }) => isAdmin(req.user) && id !== req.user?.id,
      },
    },
  ],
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
    // Phone crop, as a CSS position such as "15% 80%". Empty means the focal point is used.
    text("mobileFocus", "Phone crop position", { required: false, admin: { hidden: true } }),
  ],
};

export const Downloads: CollectionConfig = {
  slug: "downloads",
  labels: { singular: "Download", plural: "Downloads" },
  orderable: true,
  access: { read: () => true },
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "filename"],
    description: "PDFs listed on the Downloads page. Drag to change the order.",
  },
  hooks: revalidating,
  upload: {
    staticDir: path.resolve(dirname, "../../downloads"),
    mimeTypes: ["application/pdf"],
  },
  fields: [
    text("title", "Title", { admin: { description: "Shown in the list, e.g. Welcome pack." } }),
    area("description", "Short description (optional)", undefined, { required: false }),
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
            mobileImage("heroMobile", "Top of page, for phones (optional)"),
            ...imagePosition("hero"),
            image("card", "Photo for cards and menu"),
            image("gallery", "Gallery (living, kitchen, bedroom, bathroom)", { hasMany: true }),
            image("splash", "Full-width photos (first sits above the calendar)", { hasMany: true }),
            titleSize,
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
    image("photo", "Top of page photo"),
    image("gallery", "Carousel photos (up to 3)", {
      hasMany: true,
      maxRows: 3,
      required: false,
      admin: { description: "Shown as a carousel above the links box on this page. Leave empty for no carousel." },
    }),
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
