import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home" ADD COLUMN "packages_documents_button" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_packages_documents_button" varchar;`)

  // Fills the new button's wording on an existing site (a new database is filled by the seed instead).
  // Settings is read with plain SQL: payload's own query would ask for columns that later migrations add.
  const settings = await db.execute(sql`SELECT "name" FROM "settings" LIMIT 1`);
  if (!settings.rows[0]?.name) return;
  const home = await payload.findGlobal({ slug: "home", depth: 0, req });
  if (home.packages?.documentsButton) return;
  await payload.updateGlobal({
    slug: "home",
    data: { packages: { ...home.packages, documentsButton: "Useful documents" }, _status: "published" },
    context: { disableRevalidate: true },
    req,
  });
}


export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home" DROP COLUMN "packages_documents_button";
  ALTER TABLE "_home_v" DROP COLUMN "version_packages_documents_button";`)
}
