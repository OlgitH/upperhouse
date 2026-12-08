/**
 * Fills an empty database with the site's starting content. Safe to run on every deploy: once Site settings
 * has been saved it does nothing, so it never overwrites edits made in the admin.
 */
import config from "@payload-config";
import { readFile } from "fs/promises";
import path from "path";
import { getPayload } from "payload";
import { addMissingVersions } from "./versions";
import { cottages } from "./cottages";
import { experiences } from "./experiences";
import { pages, settings } from "./pages";
import { photos } from "./photos";
import { reviews } from "./reviews";

// Vercel's disk is wiped after each build, so images saved there would vanish.
if (process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN) {
  console.error("BLOB_READ_WRITE_TOKEN is missing. Connect a public Blob store and tick 'Add a read-write token env var'.");
  process.exit(1);
}

const payload = await getPayload({ config });
// A new object for every write: the storage plugin leaves a "skip upload" flag on whatever it is given,
// so a shared one uploads only the first image.
const context = () => ({ disableRevalidate: true });

await addMissingVersions(payload);

if ((await payload.findGlobal({ slug: "settings" })).name) {
  console.log("Content already present: nothing to seed.");
  process.exit(0);
}

/* ---------- images ---------- */
const ids = new Map<object, number>();
for (const p of Object.values(photos) as { src: string; alt: string; focus?: string; mobileFocus?: string; as?: string }[]) {
  const name = p.as ?? path.basename(p.src);
  const existing = await payload.find({ collection: "media", where: { filename: { equals: name } }, limit: 1 });
  let id = existing.docs[0]?.id;
  if (!id) {
    const data = await readFile(path.join(process.cwd(), "public", p.src));
    const [focalX, focalY] = (p.focus ?? "50% 50%").split(" ").map((n) => parseInt(n, 10));
    const doc = await payload.create({
      collection: "media",
      data: { alt: p.alt, mobileFocus: p.mobileFocus, focalX, focalY },
      file: { data, name, size: data.length, mimetype: name.endsWith(".svg") ? "image/svg+xml" : "image/jpeg" },
      context: context(),
    });
    id = doc.id;
  }
  ids.set(p, id);
}
const img = (p: object) => {
  const id = ids.get(p);
  if (!id) throw new Error("Image missing from seed/photos.ts");
  return id;
};
console.log(`Images: ${ids.size}`);

/* ---------- cottages, experiences, reviews ---------- */
const cottageIds = new Map<string, number>();
for (const c of cottages) {
  const found = await payload.find({ collection: "cottages", where: { slug: { equals: c.slug } }, limit: 1 });
  const doc =
    found.docs[0] ??
    (await payload.create({
      collection: "cottages",
      context: context(),
      data: {
        ...c,
        _status: "published",
        hero: img(c.hero),
        card: img(c.card),
        gallery: c.gallery.map(img),
        splash: c.splash.map(img),
        intro: c.intro.join("\n\n"),
        layout: c.layout.map((b) => ({ title: b.title, items: b.items.join("\n") })),
        facilities: c.facilities.map((col) => ({ items: col.join("\n") })),
        outdoor: c.outdoor.join("\n"),
        accessibility: c.accessibility.join("\n"),
        floorPlan: { ...c.floorPlan, image: img(c.floorPlan.image) },
      },
    }));
  cottageIds.set(c.name, doc.id);
}

for (const x of experiences) {
  const found = await payload.find({ collection: "experiences", where: { slug: { equals: x.slug } }, limit: 1 });
  if (!found.docs[0]) {
    await payload.create({ collection: "experiences", context: context(), data: { ...x, _status: "published", body: x.body.join("\n\n"), photo: img(x.photo) } });
  }
}

let featured: number | undefined;
for (const r of reviews) {
  const found = await payload.find({
    collection: "reviews",
    where: { and: [{ quote: { equals: r.quote } }, { date: { equals: r.date } }] },
    limit: 1,
  });
  const doc =
    found.docs[0] ??
    (await payload.create({
      collection: "reviews",
      context: context(),
      data: { _status: "published", cottage: cottageIds.get(r.property)!, date: r.date, quote: r.quote, ratings: r.ratings },
    }));
  if (r.ratings && r.property === "Black Hill Barn") featured ??= doc.id;
}
console.log(`Cottages: ${cottages.length}, experiences: ${experiences.length}, reviews: ${reviews.length}`);

/* ---------- pages, then settings last (it marks the seed as complete) ---------- */
for (const [slug, data] of Object.entries(pages(img, featured))) {
  await payload.updateGlobal({ slug: slug as "home", data: { ...data, _status: "published" } as never, context: context() });
}
await payload.updateGlobal({ slug: "settings", data: { ...settings, _status: "published" }, context: context() });

console.log("Seed complete.");
process.exit(0);
