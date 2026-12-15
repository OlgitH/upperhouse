import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { downloadsPage } from '../seed/pages'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_downloads_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__downloads_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "downloads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "downloads_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"hero_image_id" integer,
  	"hero_mobile_image_id" integer,
  	"hero_position_y" numeric,
  	"hero_position_x" numeric,
  	"hero_title" varchar,
  	"hero_phone_title_size" numeric,
  	"intro" varchar,
  	"empty" varchar,
  	"view_label" varchar,
  	"download_button" varchar,
  	"back_button" varchar,
  	"fallback" varchar,
  	"_status" "enum_downloads_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_downloads_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_mobile_image_id" integer,
  	"version_hero_position_y" numeric,
  	"version_hero_position_x" numeric,
  	"version_hero_title" varchar,
  	"version_hero_phone_title_size" numeric,
  	"version_intro" varchar,
  	"version_empty" varchar,
  	"version_view_label" varchar,
  	"version_download_button" varchar,
  	"version_back_button" varchar,
  	"version_fallback" varchar,
  	"version__status" "enum__downloads_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "downloads_id" integer;
  ALTER TABLE "downloads_page" ADD CONSTRAINT "downloads_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "downloads_page" ADD CONSTRAINT "downloads_page_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_downloads_page_v" ADD CONSTRAINT "_downloads_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_downloads_page_v" ADD CONSTRAINT "_downloads_page_v_version_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("version_hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "downloads__order_idx" ON "downloads" USING btree ("_order");
  CREATE INDEX "downloads_updated_at_idx" ON "downloads" USING btree ("updated_at");
  CREATE INDEX "downloads_created_at_idx" ON "downloads" USING btree ("created_at");
  CREATE UNIQUE INDEX "downloads_filename_idx" ON "downloads" USING btree ("filename");
  CREATE INDEX "downloads_page_hero_hero_image_idx" ON "downloads_page" USING btree ("hero_image_id");
  CREATE INDEX "downloads_page_hero_hero_mobile_image_idx" ON "downloads_page" USING btree ("hero_mobile_image_id");
  CREATE INDEX "downloads_page__status_idx" ON "downloads_page" USING btree ("_status");
  CREATE INDEX "_downloads_page_v_version_hero_version_hero_image_idx" ON "_downloads_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_downloads_page_v_version_hero_version_hero_mobile_image_idx" ON "_downloads_page_v" USING btree ("version_hero_mobile_image_id");
  CREATE INDEX "_downloads_page_v_version_version__status_idx" ON "_downloads_page_v" USING btree ("version__status");
  CREATE INDEX "_downloads_page_v_created_at_idx" ON "_downloads_page_v" USING btree ("created_at");
  CREATE INDEX "_downloads_page_v_updated_at_idx" ON "_downloads_page_v" USING btree ("updated_at");
  CREATE INDEX "_downloads_page_v_latest_idx" ON "_downloads_page_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_downloads_fk" FOREIGN KEY ("downloads_id") REFERENCES "public"."downloads"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_downloads_id_idx" ON "payload_locked_documents_rels" USING btree ("downloads_id");`)

  // Creates the Downloads page settings on an existing site (a new database is filled by the seed instead).
  const opts = { depth: 0, req } as const;
  if (!(await payload.findGlobal({ slug: "settings", ...opts })).name) return;
  const existing = await payload.findGlobal({ slug: "downloads-page", ...opts });
  if (existing.hero?.title) return;
  const contact = await payload.findGlobal({ slug: "contact-page", ...opts });
  const image = typeof contact.hero?.image === "object" ? contact.hero.image?.id : contact.hero?.image;
  if (!image) return;
  const { title, ...rest } = downloadsPage;
  await payload.updateGlobal({
    slug: "downloads-page",
    data: { ...rest, hero: { image, title }, _status: "published" },
    context: { disableRevalidate: true },
    req,
  });
}


export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "downloads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "downloads_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_downloads_page_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "downloads" CASCADE;
  DROP TABLE "downloads_page" CASCADE;
  DROP TABLE "_downloads_page_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_downloads_fk";
  
  DROP INDEX "payload_locked_documents_rels_downloads_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "downloads_id";
  DROP TYPE "public"."enum_downloads_page_status";
  DROP TYPE "public"."enum__downloads_page_v_version_status";`)
}
