import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/** Drops "Season dates available on request." from the rates footnote. Only the old default wording is changed, never an edited footnote. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const pages = await payload.findGlobal({ slug: 'cottage-pages', depth: 0, req })
  const old = 'Season dates available on request. Stays of 3 to 7 nights include one complimentary 2-hour sauna and spa session.'
  if (pages.rates?.footnote?.trim() !== old) return
  await payload.updateGlobal({
    slug: 'cottage-pages',
    data: { rates: { ...pages.rates, footnote: old.replace('Season dates available on request. ', '') }, _status: 'published' },
    context: { disableRevalidate: true },
    req,
  })
}

export async function down(_: MigrateDownArgs): Promise<void> {}
