import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "cottages_layout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"items" varchar NOT NULL
  );
  
  CREATE TABLE "cottages_facilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"items" varchar NOT NULL
  );
  
  CREATE TABLE "cottages_rates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nights" numeric NOT NULL,
  	"low" numeric NOT NULL,
  	"mid" numeric NOT NULL,
  	"high" numeric NOT NULL
  );
  
  CREATE TABLE "cottages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"menu_note" varchar NOT NULL,
  	"strapline" varchar NOT NULL,
  	"sleeps" numeric NOT NULL,
  	"sleeps_extra" numeric NOT NULL,
  	"bedrooms" varchar NOT NULL,
  	"bathrooms" varchar NOT NULL,
  	"dogs" varchar NOT NULL,
  	"intro" varchar NOT NULL,
  	"hero_id" integer NOT NULL,
  	"card_id" integer NOT NULL,
  	"phone_title_size" numeric,
  	"outdoor" varchar NOT NULL,
  	"accessibility" varchar NOT NULL,
  	"floor_plan_image_id" integer NOT NULL,
  	"floor_plan_heading" varchar NOT NULL,
  	"floor_plan_intro" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "cottages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "experiences_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "experiences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"body" varchar NOT NULL,
  	"photo_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"cottage_id" integer NOT NULL,
  	"date" varchar NOT NULL,
  	"quote" varchar NOT NULL,
  	"ratings_comfort" numeric,
  	"ratings_cleanliness" numeric,
  	"ratings_equipment" numeric,
  	"ratings_location" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"mobile_focus" varchar,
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
  
  CREATE TABLE "bookings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cottage_id" integer NOT NULL,
  	"from" timestamp(3) with time zone NOT NULL,
  	"to" timestamp(3) with time zone NOT NULL,
  	"guest" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "enquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"cottage" varchar NOT NULL,
  	"arrival" varchar NOT NULL,
  	"departure" varchar NOT NULL,
  	"details" varchar NOT NULL,
  	"emailed" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"cottages_id" integer,
  	"experiences_id" integer,
  	"reviews_id" integer,
  	"media_id" integer,
  	"bookings_id" integer,
  	"enquiries_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"image_id" integer NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_phone_title_size" numeric,
  	"hero_cottages_button" varchar NOT NULL,
  	"hero_spa_button" varchar NOT NULL,
  	"cottages_statement" varchar NOT NULL,
  	"cottages_card_link" varchar NOT NULL,
  	"spa_image_id" integer NOT NULL,
  	"spa_eyebrow" varchar NOT NULL,
  	"spa_heading" varchar NOT NULL,
  	"spa_text" varchar NOT NULL,
  	"spa_button" varchar NOT NULL,
  	"about_heading" varchar NOT NULL,
  	"about_body" varchar NOT NULL,
  	"about_button" varchar NOT NULL,
  	"about_image_id" integer NOT NULL,
  	"packages_heading" varchar NOT NULL,
  	"packages_text" varchar NOT NULL,
  	"packages_button" varchar NOT NULL,
  	"quote_review_id" integer,
  	"quote_attribution" varchar NOT NULL,
  	"quote_button" varchar NOT NULL,
  	"bottom_image_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "cottage_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"list_heading" varchar NOT NULL,
  	"explore_label" varchar NOT NULL,
  	"availability_label" varchar NOT NULL,
  	"facts_sleeps" varchar NOT NULL,
  	"facts_sleeps_extra" varchar NOT NULL,
  	"facts_bedrooms" varchar NOT NULL,
  	"facts_bathrooms" varchar NOT NULL,
  	"facts_dogs" varchar NOT NULL,
  	"floor_plan_label" varchar NOT NULL,
  	"facilities_heading" varchar NOT NULL,
  	"outdoor_heading" varchar NOT NULL,
  	"accessibility_heading" varchar NOT NULL,
  	"reviews_eyebrow" varchar NOT NULL,
  	"reviews_heading" varchar NOT NULL,
  	"reviews_button" varchar NOT NULL,
  	"cross_sell_bigger" varchar NOT NULL,
  	"cross_sell_smaller" varchar NOT NULL,
  	"cross_sell_link" varchar NOT NULL,
  	"booking_heading" varchar NOT NULL,
  	"booking_intro" varchar NOT NULL,
  	"booking_extras" varchar NOT NULL,
  	"booking_terms" varchar NOT NULL,
  	"booking_submit" varchar NOT NULL,
  	"booking_reassurance" varchar NOT NULL,
  	"booking_thanks_title" varchar NOT NULL,
  	"booking_thanks_text" varchar NOT NULL,
  	"rates_eyebrow" varchar NOT NULL,
  	"rates_heading" varchar NOT NULL,
  	"rates_intro" varchar NOT NULL,
  	"rates_nights" varchar NOT NULL,
  	"rates_low" varchar NOT NULL,
  	"rates_mid" varchar NOT NULL,
  	"rates_high" varchar NOT NULL,
  	"rates_footnote" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "experience_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_phone_title_size" numeric,
  	"intro" varchar NOT NULL,
  	"read_more" varchar NOT NULL,
  	"bottom_image_id" integer NOT NULL,
  	"detail_more_info" varchar NOT NULL,
  	"detail_all_button" varchar NOT NULL,
  	"detail_more_heading" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "spa_page_sauna_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"price" varchar NOT NULL
  );
  
  CREATE TABLE "spa_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_phone_title_size" numeric,
  	"lead" varchar NOT NULL,
  	"body" varchar NOT NULL,
  	"image_id" integer NOT NULL,
  	"sauna_title" varchar NOT NULL,
  	"sauna_subtitle" varchar NOT NULL,
  	"sauna_included" varchar NOT NULL,
  	"sauna_note" varchar NOT NULL,
  	"treatments_title" varchar NOT NULL,
  	"treatments_body" varchar NOT NULL,
  	"treatments_link_label" varchar NOT NULL,
  	"treatments_link_url" varchar NOT NULL,
  	"movement_title" varchar NOT NULL,
  	"movement_body" varchar NOT NULL,
  	"banner_text" varchar NOT NULL,
  	"banner_contact_button" varchar NOT NULL,
  	"banner_email_button" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "spa_page_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "packages_page_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"items" varchar NOT NULL
  );
  
  CREATE TABLE "packages_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_phone_title_size" numeric,
  	"intro" varchar NOT NULL,
  	"document_heading" varchar NOT NULL,
  	"document_text" varchar NOT NULL,
  	"document_url" varchar,
  	"document_view_button" varchar NOT NULL,
  	"document_email_button" varchar NOT NULL,
  	"bottom_image_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "location_page_driving" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "location_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_phone_title_size" numeric,
  	"lead" varchar NOT NULL,
  	"satnav_label" varchar NOT NULL,
  	"satnav_postcode" varchar NOT NULL,
  	"satnav_note" varchar NOT NULL,
  	"satnav_what3words_label" varchar NOT NULL,
  	"train_title" varchar NOT NULL,
  	"train_text" varchar NOT NULL,
  	"bottom_image_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "reviews_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_phone_title_size" numeric,
  	"all_filter" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_phone_title_size" numeric,
  	"intro" varchar NOT NULL,
  	"labels_email" varchar NOT NULL,
  	"labels_phone" varchar NOT NULL,
  	"labels_address" varchar NOT NULL,
  	"labels_what3words" varchar NOT NULL,
  	"labels_google_maps" varchar NOT NULL,
  	"labels_what3words_link" varchar NOT NULL,
  	"booking_heading" varchar NOT NULL,
  	"booking_text" varchar NOT NULL,
  	"booking_packages_button" varchar NOT NULL,
  	"bottom_image_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"show_cottages" boolean
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"title_suffix" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"logo_id" integer,
  	"email" varchar NOT NULL,
  	"enquiry_email" varchar,
  	"phone" varchar NOT NULL,
  	"address" varchar NOT NULL,
  	"what3words" varchar NOT NULL,
  	"lat" numeric NOT NULL,
  	"lng" numeric NOT NULL,
  	"menu_email_label" varchar NOT NULL,
  	"footer_email_label" varchar NOT NULL,
  	"footer_phone_label" varchar NOT NULL,
  	"footer_note" varchar NOT NULL,
  	"copyright" varchar NOT NULL,
  	"book_now_label" varchar NOT NULL,
  	"check_availability_label" varchar NOT NULL,
  	"extras_eyebrow" varchar NOT NULL,
  	"extras_heading" varchar NOT NULL,
  	"extras_text_before" varchar NOT NULL,
  	"extras_link_text" varchar NOT NULL,
  	"extras_text_after" varchar NOT NULL,
  	"extras_items" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "cottages_layout" ADD CONSTRAINT "cottages_layout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cottages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cottages_facilities" ADD CONSTRAINT "cottages_facilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cottages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cottages_rates" ADD CONSTRAINT "cottages_rates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cottages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cottages" ADD CONSTRAINT "cottages_hero_id_media_id_fk" FOREIGN KEY ("hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cottages" ADD CONSTRAINT "cottages_card_id_media_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cottages" ADD CONSTRAINT "cottages_floor_plan_image_id_media_id_fk" FOREIGN KEY ("floor_plan_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cottages_rels" ADD CONSTRAINT "cottages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cottages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cottages_rels" ADD CONSTRAINT "cottages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experiences_links" ADD CONSTRAINT "experiences_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experiences" ADD CONSTRAINT "experiences_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews" ADD CONSTRAINT "reviews_cottage_id_cottages_id_fk" FOREIGN KEY ("cottage_id") REFERENCES "public"."cottages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bookings" ADD CONSTRAINT "bookings_cottage_id_cottages_id_fk" FOREIGN KEY ("cottage_id") REFERENCES "public"."cottages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cottages_fk" FOREIGN KEY ("cottages_id") REFERENCES "public"."cottages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_experiences_fk" FOREIGN KEY ("experiences_id") REFERENCES "public"."experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_bookings_fk" FOREIGN KEY ("bookings_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_enquiries_fk" FOREIGN KEY ("enquiries_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_tiles" ADD CONSTRAINT "home_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_tiles" ADD CONSTRAINT "home_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_spa_image_id_media_id_fk" FOREIGN KEY ("spa_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_about_image_id_media_id_fk" FOREIGN KEY ("about_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_quote_review_id_reviews_id_fk" FOREIGN KEY ("quote_review_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_bottom_image_id_media_id_fk" FOREIGN KEY ("bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experience_page" ADD CONSTRAINT "experience_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experience_page" ADD CONSTRAINT "experience_page_bottom_image_id_media_id_fk" FOREIGN KEY ("bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "spa_page_sauna_prices" ADD CONSTRAINT "spa_page_sauna_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."spa_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "spa_page" ADD CONSTRAINT "spa_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "spa_page" ADD CONSTRAINT "spa_page_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "spa_page_rels" ADD CONSTRAINT "spa_page_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."spa_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "spa_page_rels" ADD CONSTRAINT "spa_page_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_page_groups" ADD CONSTRAINT "packages_page_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_page" ADD CONSTRAINT "packages_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_page" ADD CONSTRAINT "packages_page_bottom_image_id_media_id_fk" FOREIGN KEY ("bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "location_page_driving" ADD CONSTRAINT "location_page_driving_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."location_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "location_page" ADD CONSTRAINT "location_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "location_page" ADD CONSTRAINT "location_page_bottom_image_id_media_id_fk" FOREIGN KEY ("bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_page" ADD CONSTRAINT "reviews_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page" ADD CONSTRAINT "contact_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page" ADD CONSTRAINT "contact_page_bottom_image_id_media_id_fk" FOREIGN KEY ("bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_nav" ADD CONSTRAINT "settings_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "cottages_layout_order_idx" ON "cottages_layout" USING btree ("_order");
  CREATE INDEX "cottages_layout_parent_id_idx" ON "cottages_layout" USING btree ("_parent_id");
  CREATE INDEX "cottages_facilities_order_idx" ON "cottages_facilities" USING btree ("_order");
  CREATE INDEX "cottages_facilities_parent_id_idx" ON "cottages_facilities" USING btree ("_parent_id");
  CREATE INDEX "cottages_rates_order_idx" ON "cottages_rates" USING btree ("_order");
  CREATE INDEX "cottages_rates_parent_id_idx" ON "cottages_rates" USING btree ("_parent_id");
  CREATE INDEX "cottages__order_idx" ON "cottages" USING btree ("_order");
  CREATE UNIQUE INDEX "cottages_slug_idx" ON "cottages" USING btree ("slug");
  CREATE INDEX "cottages_hero_idx" ON "cottages" USING btree ("hero_id");
  CREATE INDEX "cottages_card_idx" ON "cottages" USING btree ("card_id");
  CREATE INDEX "cottages_floor_plan_floor_plan_image_idx" ON "cottages" USING btree ("floor_plan_image_id");
  CREATE INDEX "cottages_updated_at_idx" ON "cottages" USING btree ("updated_at");
  CREATE INDEX "cottages_created_at_idx" ON "cottages" USING btree ("created_at");
  CREATE INDEX "cottages_rels_order_idx" ON "cottages_rels" USING btree ("order");
  CREATE INDEX "cottages_rels_parent_idx" ON "cottages_rels" USING btree ("parent_id");
  CREATE INDEX "cottages_rels_path_idx" ON "cottages_rels" USING btree ("path");
  CREATE INDEX "cottages_rels_media_id_idx" ON "cottages_rels" USING btree ("media_id");
  CREATE INDEX "experiences_links_order_idx" ON "experiences_links" USING btree ("_order");
  CREATE INDEX "experiences_links_parent_id_idx" ON "experiences_links" USING btree ("_parent_id");
  CREATE INDEX "experiences__order_idx" ON "experiences" USING btree ("_order");
  CREATE UNIQUE INDEX "experiences_slug_idx" ON "experiences" USING btree ("slug");
  CREATE INDEX "experiences_photo_idx" ON "experiences" USING btree ("photo_id");
  CREATE INDEX "experiences_updated_at_idx" ON "experiences" USING btree ("updated_at");
  CREATE INDEX "experiences_created_at_idx" ON "experiences" USING btree ("created_at");
  CREATE INDEX "reviews__order_idx" ON "reviews" USING btree ("_order");
  CREATE INDEX "reviews_cottage_idx" ON "reviews" USING btree ("cottage_id");
  CREATE INDEX "reviews_updated_at_idx" ON "reviews" USING btree ("updated_at");
  CREATE INDEX "reviews_created_at_idx" ON "reviews" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "bookings_cottage_idx" ON "bookings" USING btree ("cottage_id");
  CREATE INDEX "bookings_updated_at_idx" ON "bookings" USING btree ("updated_at");
  CREATE INDEX "bookings_created_at_idx" ON "bookings" USING btree ("created_at");
  CREATE INDEX "enquiries_updated_at_idx" ON "enquiries" USING btree ("updated_at");
  CREATE INDEX "enquiries_created_at_idx" ON "enquiries" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_cottages_id_idx" ON "payload_locked_documents_rels" USING btree ("cottages_id");
  CREATE INDEX "payload_locked_documents_rels_experiences_id_idx" ON "payload_locked_documents_rels" USING btree ("experiences_id");
  CREATE INDEX "payload_locked_documents_rels_reviews_id_idx" ON "payload_locked_documents_rels" USING btree ("reviews_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_bookings_id_idx" ON "payload_locked_documents_rels" USING btree ("bookings_id");
  CREATE INDEX "payload_locked_documents_rels_enquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("enquiries_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_tiles_order_idx" ON "home_tiles" USING btree ("_order");
  CREATE INDEX "home_tiles_parent_id_idx" ON "home_tiles" USING btree ("_parent_id");
  CREATE INDEX "home_tiles_image_idx" ON "home_tiles" USING btree ("image_id");
  CREATE INDEX "home_hero_hero_image_idx" ON "home" USING btree ("hero_image_id");
  CREATE INDEX "home_spa_spa_image_idx" ON "home" USING btree ("spa_image_id");
  CREATE INDEX "home_about_about_image_idx" ON "home" USING btree ("about_image_id");
  CREATE INDEX "home_quote_quote_review_idx" ON "home" USING btree ("quote_review_id");
  CREATE INDEX "home_bottom_image_idx" ON "home" USING btree ("bottom_image_id");
  CREATE INDEX "experience_page_hero_hero_image_idx" ON "experience_page" USING btree ("hero_image_id");
  CREATE INDEX "experience_page_bottom_image_idx" ON "experience_page" USING btree ("bottom_image_id");
  CREATE INDEX "spa_page_sauna_prices_order_idx" ON "spa_page_sauna_prices" USING btree ("_order");
  CREATE INDEX "spa_page_sauna_prices_parent_id_idx" ON "spa_page_sauna_prices" USING btree ("_parent_id");
  CREATE INDEX "spa_page_hero_hero_image_idx" ON "spa_page" USING btree ("hero_image_id");
  CREATE INDEX "spa_page_image_idx" ON "spa_page" USING btree ("image_id");
  CREATE INDEX "spa_page_rels_order_idx" ON "spa_page_rels" USING btree ("order");
  CREATE INDEX "spa_page_rels_parent_idx" ON "spa_page_rels" USING btree ("parent_id");
  CREATE INDEX "spa_page_rels_path_idx" ON "spa_page_rels" USING btree ("path");
  CREATE INDEX "spa_page_rels_media_id_idx" ON "spa_page_rels" USING btree ("media_id");
  CREATE INDEX "packages_page_groups_order_idx" ON "packages_page_groups" USING btree ("_order");
  CREATE INDEX "packages_page_groups_parent_id_idx" ON "packages_page_groups" USING btree ("_parent_id");
  CREATE INDEX "packages_page_hero_hero_image_idx" ON "packages_page" USING btree ("hero_image_id");
  CREATE INDEX "packages_page_bottom_image_idx" ON "packages_page" USING btree ("bottom_image_id");
  CREATE INDEX "location_page_driving_order_idx" ON "location_page_driving" USING btree ("_order");
  CREATE INDEX "location_page_driving_parent_id_idx" ON "location_page_driving" USING btree ("_parent_id");
  CREATE INDEX "location_page_hero_hero_image_idx" ON "location_page" USING btree ("hero_image_id");
  CREATE INDEX "location_page_bottom_image_idx" ON "location_page" USING btree ("bottom_image_id");
  CREATE INDEX "reviews_page_hero_hero_image_idx" ON "reviews_page" USING btree ("hero_image_id");
  CREATE INDEX "contact_page_hero_hero_image_idx" ON "contact_page" USING btree ("hero_image_id");
  CREATE INDEX "contact_page_bottom_image_idx" ON "contact_page" USING btree ("bottom_image_id");
  CREATE INDEX "settings_nav_order_idx" ON "settings_nav" USING btree ("_order");
  CREATE INDEX "settings_nav_parent_id_idx" ON "settings_nav" USING btree ("_parent_id");
  CREATE INDEX "settings_logo_idx" ON "settings" USING btree ("logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "cottages_layout" CASCADE;
  DROP TABLE "cottages_facilities" CASCADE;
  DROP TABLE "cottages_rates" CASCADE;
  DROP TABLE "cottages" CASCADE;
  DROP TABLE "cottages_rels" CASCADE;
  DROP TABLE "experiences_links" CASCADE;
  DROP TABLE "experiences" CASCADE;
  DROP TABLE "reviews" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "bookings" CASCADE;
  DROP TABLE "enquiries" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_tiles" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "cottage_pages" CASCADE;
  DROP TABLE "experience_page" CASCADE;
  DROP TABLE "spa_page_sauna_prices" CASCADE;
  DROP TABLE "spa_page" CASCADE;
  DROP TABLE "spa_page_rels" CASCADE;
  DROP TABLE "packages_page_groups" CASCADE;
  DROP TABLE "packages_page" CASCADE;
  DROP TABLE "location_page_driving" CASCADE;
  DROP TABLE "location_page" CASCADE;
  DROP TABLE "reviews_page" CASCADE;
  DROP TABLE "contact_page" CASCADE;
  DROP TABLE "settings_nav" CASCADE;
  DROP TABLE "settings" CASCADE;`)
}
