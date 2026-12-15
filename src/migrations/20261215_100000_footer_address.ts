import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/** The footer and contact address now read "Upper House Farm". Only the old default wording is replaced, never an edited address. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const settings = await payload.findGlobal({ slug: 'settings', depth: 0, req })
  const old = 'Upper House & Spa\nCraswall\nHerefordshire\nHR2 0PN'
  if (settings.address?.replace(/\r\n/g, '\n').trim() !== old) return
  await payload.updateGlobal({
    slug: 'settings',
    data: { address: old.replace('Upper House & Spa', 'Upper House Farm'), _status: 'published' },
    context: { disableRevalidate: true },
    req,
  })
}

export async function down(_: MigrateDownArgs): Promise<void> {}
