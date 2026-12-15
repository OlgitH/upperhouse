import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { settings as seed } from '../seed/pages'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "footer_credit" varchar;
  ALTER TABLE "settings" ADD COLUMN "footer_credit_url" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_footer_credit" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_footer_credit_url" varchar;`)

  // Fills the website credit on an existing site if it has never been set. Edited values are never replaced.
  const current = await payload.findGlobal({ slug: "settings", depth: 0, req });
  if (!current.name || current.footerCredit != null) return;
  await payload.updateGlobal({
    slug: "settings",
    data: { footerCredit: seed.footerCredit, footerCreditUrl: seed.footerCreditUrl, _status: "published" },
    context: { disableRevalidate: true },
    req,
  });
}


export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP COLUMN "footer_credit";
  ALTER TABLE "settings" DROP COLUMN "footer_credit_url";
  ALTER TABLE "_settings_v" DROP COLUMN "version_footer_credit";
  ALTER TABLE "_settings_v" DROP COLUMN "version_footer_credit_url";`)
}
