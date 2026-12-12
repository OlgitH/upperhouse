import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cottages" ADD COLUMN "hero_mobile_id" integer;
  ALTER TABLE "_cottages_v" ADD COLUMN "version_hero_mobile_id" integer;
  ALTER TABLE "home" ADD COLUMN "hero_mobile_image_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_mobile_image_id" integer;
  ALTER TABLE "experience_page" ADD COLUMN "hero_mobile_image_id" integer;
  ALTER TABLE "_experience_page_v" ADD COLUMN "version_hero_mobile_image_id" integer;
  ALTER TABLE "spa_page" ADD COLUMN "hero_mobile_image_id" integer;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_hero_mobile_image_id" integer;
  ALTER TABLE "packages_page" ADD COLUMN "hero_mobile_image_id" integer;
  ALTER TABLE "_packages_page_v" ADD COLUMN "version_hero_mobile_image_id" integer;
  ALTER TABLE "location_page" ADD COLUMN "hero_mobile_image_id" integer;
  ALTER TABLE "_location_page_v" ADD COLUMN "version_hero_mobile_image_id" integer;
  ALTER TABLE "reviews_page" ADD COLUMN "hero_mobile_image_id" integer;
  ALTER TABLE "_reviews_page_v" ADD COLUMN "version_hero_mobile_image_id" integer;
  ALTER TABLE "contact_page" ADD COLUMN "hero_mobile_image_id" integer;
  ALTER TABLE "_contact_page_v" ADD COLUMN "version_hero_mobile_image_id" integer;
  ALTER TABLE "cottages" ADD CONSTRAINT "cottages_hero_mobile_id_media_id_fk" FOREIGN KEY ("hero_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cottages_v" ADD CONSTRAINT "_cottages_v_version_hero_mobile_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experience_page" ADD CONSTRAINT "experience_page_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experience_page_v" ADD CONSTRAINT "_experience_page_v_version_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "spa_page" ADD CONSTRAINT "spa_page_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_spa_page_v" ADD CONSTRAINT "_spa_page_v_version_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_page" ADD CONSTRAINT "packages_page_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_page_v" ADD CONSTRAINT "_packages_page_v_version_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "location_page" ADD CONSTRAINT "location_page_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_location_page_v" ADD CONSTRAINT "_location_page_v_version_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_page" ADD CONSTRAINT "reviews_page_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_page_v" ADD CONSTRAINT "_reviews_page_v_version_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page" ADD CONSTRAINT "contact_page_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_page_v" ADD CONSTRAINT "_contact_page_v_version_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "cottages_hero_mobile_idx" ON "cottages" USING btree ("hero_mobile_id");
  CREATE INDEX "_cottages_v_version_version_hero_mobile_idx" ON "_cottages_v" USING btree ("version_hero_mobile_id");
  CREATE INDEX "home_hero_hero_mobile_image_idx" ON "home" USING btree ("hero_mobile_image_id");
  CREATE INDEX "_home_v_version_hero_version_hero_mobile_image_idx" ON "_home_v" USING btree ("version_hero_mobile_image_id");
  CREATE INDEX "experience_page_hero_hero_mobile_image_idx" ON "experience_page" USING btree ("hero_mobile_image_id");
  CREATE INDEX "_experience_page_v_version_hero_version_hero_mobile_imag_idx" ON "_experience_page_v" USING btree ("version_hero_mobile_image_id");
  CREATE INDEX "spa_page_hero_hero_mobile_image_idx" ON "spa_page" USING btree ("hero_mobile_image_id");
  CREATE INDEX "_spa_page_v_version_hero_version_hero_mobile_image_idx" ON "_spa_page_v" USING btree ("version_hero_mobile_image_id");
  CREATE INDEX "packages_page_hero_hero_mobile_image_idx" ON "packages_page" USING btree ("hero_mobile_image_id");
  CREATE INDEX "_packages_page_v_version_hero_version_hero_mobile_image_idx" ON "_packages_page_v" USING btree ("version_hero_mobile_image_id");
  CREATE INDEX "location_page_hero_hero_mobile_image_idx" ON "location_page" USING btree ("hero_mobile_image_id");
  CREATE INDEX "_location_page_v_version_hero_version_hero_mobile_image_idx" ON "_location_page_v" USING btree ("version_hero_mobile_image_id");
  CREATE INDEX "reviews_page_hero_hero_mobile_image_idx" ON "reviews_page" USING btree ("hero_mobile_image_id");
  CREATE INDEX "_reviews_page_v_version_hero_version_hero_mobile_image_idx" ON "_reviews_page_v" USING btree ("version_hero_mobile_image_id");
  CREATE INDEX "contact_page_hero_hero_mobile_image_idx" ON "contact_page" USING btree ("hero_mobile_image_id");
  CREATE INDEX "_contact_page_v_version_hero_version_hero_mobile_image_idx" ON "_contact_page_v" USING btree ("version_hero_mobile_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cottages" DROP CONSTRAINT "cottages_hero_mobile_id_media_id_fk";
  
  ALTER TABLE "_cottages_v" DROP CONSTRAINT "_cottages_v_version_hero_mobile_id_media_id_fk";
  
  ALTER TABLE "home" DROP CONSTRAINT "home_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "experience_page" DROP CONSTRAINT "experience_page_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_experience_page_v" DROP CONSTRAINT "_experience_page_v_version_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "spa_page" DROP CONSTRAINT "spa_page_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_spa_page_v" DROP CONSTRAINT "_spa_page_v_version_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "packages_page" DROP CONSTRAINT "packages_page_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_packages_page_v" DROP CONSTRAINT "_packages_page_v_version_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "location_page" DROP CONSTRAINT "location_page_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_location_page_v" DROP CONSTRAINT "_location_page_v_version_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "reviews_page" DROP CONSTRAINT "reviews_page_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_reviews_page_v" DROP CONSTRAINT "_reviews_page_v_version_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "contact_page" DROP CONSTRAINT "contact_page_hero_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_contact_page_v" DROP CONSTRAINT "_contact_page_v_version_hero_mobile_image_id_media_id_fk";
  
  DROP INDEX "cottages_hero_mobile_idx";
  DROP INDEX "_cottages_v_version_version_hero_mobile_idx";
  DROP INDEX "home_hero_hero_mobile_image_idx";
  DROP INDEX "_home_v_version_hero_version_hero_mobile_image_idx";
  DROP INDEX "experience_page_hero_hero_mobile_image_idx";
  DROP INDEX "_experience_page_v_version_hero_version_hero_mobile_imag_idx";
  DROP INDEX "spa_page_hero_hero_mobile_image_idx";
  DROP INDEX "_spa_page_v_version_hero_version_hero_mobile_image_idx";
  DROP INDEX "packages_page_hero_hero_mobile_image_idx";
  DROP INDEX "_packages_page_v_version_hero_version_hero_mobile_image_idx";
  DROP INDEX "location_page_hero_hero_mobile_image_idx";
  DROP INDEX "_location_page_v_version_hero_version_hero_mobile_image_idx";
  DROP INDEX "reviews_page_hero_hero_mobile_image_idx";
  DROP INDEX "_reviews_page_v_version_hero_version_hero_mobile_image_idx";
  DROP INDEX "contact_page_hero_hero_mobile_image_idx";
  DROP INDEX "_contact_page_v_version_hero_version_hero_mobile_image_idx";
  ALTER TABLE "cottages" DROP COLUMN "hero_mobile_id";
  ALTER TABLE "_cottages_v" DROP COLUMN "version_hero_mobile_id";
  ALTER TABLE "home" DROP COLUMN "hero_mobile_image_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_mobile_image_id";
  ALTER TABLE "experience_page" DROP COLUMN "hero_mobile_image_id";
  ALTER TABLE "_experience_page_v" DROP COLUMN "version_hero_mobile_image_id";
  ALTER TABLE "spa_page" DROP COLUMN "hero_mobile_image_id";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_hero_mobile_image_id";
  ALTER TABLE "packages_page" DROP COLUMN "hero_mobile_image_id";
  ALTER TABLE "_packages_page_v" DROP COLUMN "version_hero_mobile_image_id";
  ALTER TABLE "location_page" DROP COLUMN "hero_mobile_image_id";
  ALTER TABLE "_location_page_v" DROP COLUMN "version_hero_mobile_image_id";
  ALTER TABLE "reviews_page" DROP COLUMN "hero_mobile_image_id";
  ALTER TABLE "_reviews_page_v" DROP COLUMN "version_hero_mobile_image_id";
  ALTER TABLE "contact_page" DROP COLUMN "hero_mobile_image_id";
  ALTER TABLE "_contact_page_v" DROP COLUMN "version_hero_mobile_image_id";`)
}
