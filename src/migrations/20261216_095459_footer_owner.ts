import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "footer_owner_label" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_footer_owner_label" varchar;`)

  // Existing site: "Managed by Marnie Black" becomes a red "Owner" heading over the name. A new database is filled by the seed instead.
  const current = await payload.findGlobal({ slug: "settings", depth: 0, req });
  if (!current.name || current.footerOwnerLabel) return;
  const name = (current.footerManagedBy ?? "").replace(/^managed by\s+/i, "");
  await payload.updateGlobal({
    slug: "settings",
    data: { footerOwnerLabel: "Owner", footerManagedBy: name, _status: "published" },
    context: { disableRevalidate: true },
    req,
  });
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP COLUMN "footer_owner_label";
  ALTER TABLE "_settings_v" DROP COLUMN "version_footer_owner_label";`)
}
