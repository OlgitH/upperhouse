import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/** The "Immerse yourself" section now shows three photos. Adds two from the library when it still has fewer than three. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const home = await payload.findGlobal({ slug: 'home', depth: 0, req })
  const have = (home.about?.images ?? []).map((m) => (typeof m === 'number' ? m : m.id))
  if (have.length === 0 || have.length >= 3) return
  const { docs } = await payload.find({
    collection: 'media',
    where: { filename: { in: ['hydrangea-barn.jpg', 'garden-view.jpg'] } },
    depth: 0,
    pagination: false,
    req,
  })
  const extra = ['hydrangea-barn.jpg', 'garden-view.jpg']
    .map((name) => docs.find((d) => d.filename === name)?.id)
    .filter((id): id is number => typeof id === 'number' && !have.includes(id))
  if (!extra.length) return
  await payload.updateGlobal({
    slug: 'home',
    data: { about: { ...home.about, images: [...have, ...extra].slice(0, 3) }, _status: 'published' },
    context: { disableRevalidate: true },
    req,
  })
}

export async function down(_: MigrateDownArgs): Promise<void> {}
