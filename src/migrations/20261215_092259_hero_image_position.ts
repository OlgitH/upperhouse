import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cottages" ADD COLUMN "hero_position_y" numeric;
  ALTER TABLE "cottages" ADD COLUMN "hero_position_x" numeric;
  ALTER TABLE "_cottages_v" ADD COLUMN "version_hero_position_y" numeric;
  ALTER TABLE "_cottages_v" ADD COLUMN "version_hero_position_x" numeric;
  ALTER TABLE "home" ADD COLUMN "hero_position_y" numeric;
  ALTER TABLE "home" ADD COLUMN "hero_position_x" numeric;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_position_y" numeric;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_position_x" numeric;
  ALTER TABLE "experience_page" ADD COLUMN "hero_position_y" numeric;
  ALTER TABLE "experience_page" ADD COLUMN "hero_position_x" numeric;
  ALTER TABLE "_experience_page_v" ADD COLUMN "version_hero_position_y" numeric;
  ALTER TABLE "_experience_page_v" ADD COLUMN "version_hero_position_x" numeric;
  ALTER TABLE "spa_page" ADD COLUMN "hero_position_y" numeric;
  ALTER TABLE "spa_page" ADD COLUMN "hero_position_x" numeric;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_hero_position_y" numeric;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_hero_position_x" numeric;
  ALTER TABLE "packages_page" ADD COLUMN "hero_position_y" numeric;
  ALTER TABLE "packages_page" ADD COLUMN "hero_position_x" numeric;
  ALTER TABLE "_packages_page_v" ADD COLUMN "version_hero_position_y" numeric;
  ALTER TABLE "_packages_page_v" ADD COLUMN "version_hero_position_x" numeric;
  ALTER TABLE "location_page" ADD COLUMN "hero_position_y" numeric;
  ALTER TABLE "location_page" ADD COLUMN "hero_position_x" numeric;
  ALTER TABLE "_location_page_v" ADD COLUMN "version_hero_position_y" numeric;
  ALTER TABLE "_location_page_v" ADD COLUMN "version_hero_position_x" numeric;
  ALTER TABLE "reviews_page" ADD COLUMN "hero_position_y" numeric;
  ALTER TABLE "reviews_page" ADD COLUMN "hero_position_x" numeric;
  ALTER TABLE "_reviews_page_v" ADD COLUMN "version_hero_position_y" numeric;
  ALTER TABLE "_reviews_page_v" ADD COLUMN "version_hero_position_x" numeric;
  ALTER TABLE "contact_page" ADD COLUMN "hero_position_y" numeric;
  ALTER TABLE "contact_page" ADD COLUMN "hero_position_x" numeric;
  ALTER TABLE "_contact_page_v" ADD COLUMN "version_hero_position_y" numeric;
  ALTER TABLE "_contact_page_v" ADD COLUMN "version_hero_position_x" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cottages" DROP COLUMN "hero_position_y";
  ALTER TABLE "cottages" DROP COLUMN "hero_position_x";
  ALTER TABLE "_cottages_v" DROP COLUMN "version_hero_position_y";
  ALTER TABLE "_cottages_v" DROP COLUMN "version_hero_position_x";
  ALTER TABLE "home" DROP COLUMN "hero_position_y";
  ALTER TABLE "home" DROP COLUMN "hero_position_x";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_position_y";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_position_x";
  ALTER TABLE "experience_page" DROP COLUMN "hero_position_y";
  ALTER TABLE "experience_page" DROP COLUMN "hero_position_x";
  ALTER TABLE "_experience_page_v" DROP COLUMN "version_hero_position_y";
  ALTER TABLE "_experience_page_v" DROP COLUMN "version_hero_position_x";
  ALTER TABLE "spa_page" DROP COLUMN "hero_position_y";
  ALTER TABLE "spa_page" DROP COLUMN "hero_position_x";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_hero_position_y";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_hero_position_x";
  ALTER TABLE "packages_page" DROP COLUMN "hero_position_y";
  ALTER TABLE "packages_page" DROP COLUMN "hero_position_x";
  ALTER TABLE "_packages_page_v" DROP COLUMN "version_hero_position_y";
  ALTER TABLE "_packages_page_v" DROP COLUMN "version_hero_position_x";
  ALTER TABLE "location_page" DROP COLUMN "hero_position_y";
  ALTER TABLE "location_page" DROP COLUMN "hero_position_x";
  ALTER TABLE "_location_page_v" DROP COLUMN "version_hero_position_y";
  ALTER TABLE "_location_page_v" DROP COLUMN "version_hero_position_x";
  ALTER TABLE "reviews_page" DROP COLUMN "hero_position_y";
  ALTER TABLE "reviews_page" DROP COLUMN "hero_position_x";
  ALTER TABLE "_reviews_page_v" DROP COLUMN "version_hero_position_y";
  ALTER TABLE "_reviews_page_v" DROP COLUMN "version_hero_position_x";
  ALTER TABLE "contact_page" DROP COLUMN "hero_position_y";
  ALTER TABLE "contact_page" DROP COLUMN "hero_position_x";
  ALTER TABLE "_contact_page_v" DROP COLUMN "version_hero_position_y";
  ALTER TABLE "_contact_page_v" DROP COLUMN "version_hero_position_x";`)
}
