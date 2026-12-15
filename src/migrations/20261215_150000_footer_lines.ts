import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { settings as seed } from '../seed/pages'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "footer_managed_by" varchar;
  ALTER TABLE "settings" ADD COLUMN "footer_terms_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "footer_downloads_label" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_footer_managed_by" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_footer_terms_label" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_footer_downloads_label" varchar;`)

  // Fills the new footer lines on an existing site (a new database is filled by the seed instead). Edited values are never replaced.
  const current = await payload.findGlobal({ slug: "settings", depth: 0, req });
  if (!current.name) return;
  await payload.updateGlobal({
    slug: "settings",
    data: {
      footerManagedBy: current.footerManagedBy ?? seed.footerManagedBy,
      footerTermsLabel: current.footerTermsLabel || seed.footerTermsLabel,
      footerDownloadsLabel: current.footerDownloadsLabel || seed.footerDownloadsLabel,
      _status: "published",
    },
    context: { disableRevalidate: true },
    req,
  });
}


export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP COLUMN "footer_managed_by";
  ALTER TABLE "settings" DROP COLUMN "footer_terms_label";
  ALTER TABLE "settings" DROP COLUMN "footer_downloads_label";
  ALTER TABLE "_settings_v" DROP COLUMN "version_footer_managed_by";
  ALTER TABLE "_settings_v" DROP COLUMN "version_footer_terms_label";
  ALTER TABLE "_settings_v" DROP COLUMN "version_footer_downloads_label";`)
}
