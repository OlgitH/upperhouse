import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { ratesIntro, spaBoxes, spaOffer } from '../seed/pages'
import { terms } from '../seed/terms'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_terms_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__terms_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "terms_page_clauses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "terms_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"title" varchar,
  	"_status" "enum_terms_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_terms_page_v_version_clauses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_terms_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_title" varchar,
  	"version__status" "enum__terms_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "home" ADD COLUMN "spa_offer" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_spa_offer" varchar;
  ALTER TABLE "spa_page" ADD COLUMN "yoga_title" varchar;
  ALTER TABLE "spa_page" ADD COLUMN "yoga_body" varchar;
  ALTER TABLE "spa_page" ADD COLUMN "yoga_link_label" varchar;
  ALTER TABLE "spa_page" ADD COLUMN "yoga_link_url" varchar;
  ALTER TABLE "spa_page" ADD COLUMN "movement_link_label" varchar;
  ALTER TABLE "spa_page" ADD COLUMN "movement_link_url" varchar;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_yoga_title" varchar;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_yoga_body" varchar;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_yoga_link_label" varchar;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_yoga_link_url" varchar;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_movement_link_label" varchar;
  ALTER TABLE "_spa_page_v" ADD COLUMN "version_movement_link_url" varchar;
  ALTER TABLE "terms_page_clauses" ADD CONSTRAINT "terms_page_clauses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."terms_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_terms_page_v_version_clauses" ADD CONSTRAINT "_terms_page_v_version_clauses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_terms_page_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "terms_page_clauses_order_idx" ON "terms_page_clauses" USING btree ("_order");
  CREATE INDEX "terms_page_clauses_parent_id_idx" ON "terms_page_clauses" USING btree ("_parent_id");
  CREATE INDEX "terms_page__status_idx" ON "terms_page" USING btree ("_status");
  CREATE INDEX "_terms_page_v_version_clauses_order_idx" ON "_terms_page_v_version_clauses" USING btree ("_order");
  CREATE INDEX "_terms_page_v_version_clauses_parent_id_idx" ON "_terms_page_v_version_clauses" USING btree ("_parent_id");
  CREATE INDEX "_terms_page_v_version_version__status_idx" ON "_terms_page_v" USING btree ("version__status");
  CREATE INDEX "_terms_page_v_created_at_idx" ON "_terms_page_v" USING btree ("created_at");
  CREATE INDEX "_terms_page_v_updated_at_idx" ON "_terms_page_v" USING btree ("updated_at");
  CREATE INDEX "_terms_page_v_latest_idx" ON "_terms_page_v" USING btree ("latest");`)

  // Content changes from the owner. Each step only fills or replaces the old wording, so edits made in the admin are never overwritten.
  const opts = { depth: 0, req } as const;
  const publish = { _status: "published" } as const;
  const ctx = { disableRevalidate: true };
  // A new database is filled by the seed instead.
  if (!(await payload.findGlobal({ slug: "settings", ...opts })).name) return;

  const cottagePages = await payload.findGlobal({ slug: "cottage-pages", ...opts });
  if (cottagePages.rates?.intro === ratesIntro.old) {
    await payload.updateGlobal({ slug: "cottage-pages", data: { rates: { ...cottagePages.rates, intro: ratesIntro.next }, ...publish }, context: ctx, req });
  }

  const home = await payload.findGlobal({ slug: "home", ...opts });
  if (!home.spa?.offer) {
    await payload.updateGlobal({ slug: "home", data: { spa: { ...home.spa, offer: spaOffer }, ...publish }, context: ctx, req });
  }

  const spa = await payload.findGlobal({ slug: "spa-page", ...opts });
  const { oldTitle, ...movement } = spaBoxes.movement;
  await payload.updateGlobal({
    slug: "spa-page",
    data: {
      yoga: spa.yoga?.title ? spa.yoga : spaBoxes.yoga,
      movement: spa.movement?.title === oldTitle ? { ...spa.movement, ...movement } : spa.movement,
      ...publish,
    },
    context: ctx,
    req,
  });

  const termsPage = await payload.findGlobal({ slug: "terms-page", ...opts });
  if (!termsPage.clauses?.length) {
    await payload.updateGlobal({ slug: "terms-page", data: { ...terms, ...publish }, context: ctx, req });
  }
}


export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "terms_page_clauses" CASCADE;
  DROP TABLE "terms_page" CASCADE;
  DROP TABLE "_terms_page_v_version_clauses" CASCADE;
  DROP TABLE "_terms_page_v" CASCADE;
  ALTER TABLE "home" DROP COLUMN "spa_offer";
  ALTER TABLE "_home_v" DROP COLUMN "version_spa_offer";
  ALTER TABLE "spa_page" DROP COLUMN "yoga_title";
  ALTER TABLE "spa_page" DROP COLUMN "yoga_body";
  ALTER TABLE "spa_page" DROP COLUMN "yoga_link_label";
  ALTER TABLE "spa_page" DROP COLUMN "yoga_link_url";
  ALTER TABLE "spa_page" DROP COLUMN "movement_link_label";
  ALTER TABLE "spa_page" DROP COLUMN "movement_link_url";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_yoga_title";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_yoga_body";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_yoga_link_label";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_yoga_link_url";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_movement_link_label";
  ALTER TABLE "_spa_page_v" DROP COLUMN "version_movement_link_url";
  DROP TYPE "public"."enum_terms_page_status";
  DROP TYPE "public"."enum__terms_page_v_version_status";`)
}
