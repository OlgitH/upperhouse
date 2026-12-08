import type { Payload } from "payload";

/**
 * Preview reads from version history, so content created before drafts were switched on needs a first version,
 * or it would be missing from previews. Does nothing once every item has one.
 */
export async function addMissingVersions(payload: Payload) {
  for (const collection of ["cottages", "experiences", "reviews"] as const) {
    const { docs } = await payload.find({ collection, where: { _status: { equals: "published" } }, pagination: false, depth: 0 });
    let added = 0;
    for (const { id } of docs) {
      const { totalDocs } = await payload.countVersions({ collection, where: { parent: { equals: id } } });
      if (totalDocs) continue;
      await payload.update({ collection, id, data: { _status: "published" }, context: { disableRevalidate: true } });
      added++;
    }
    if (added) console.log(`First versions added: ${added} ${collection}`);
  }
}
