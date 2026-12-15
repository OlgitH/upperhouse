import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/** The footer copyright reads just "© Upper House and Spa". Only the old default wording is cleared, never an edited line. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const settings = await payload.findGlobal({ slug: 'settings', depth: 0, req })
  if (settings.copyright?.trim() !== 'Craswall, Herefordshire.') return
  await payload.updateGlobal({
    slug: 'settings',
    data: { copyright: '', _status: 'published' },
    context: { disableRevalidate: true },
    req,
  })
}

export async function down(_: MigrateDownArgs): Promise<void> {}
