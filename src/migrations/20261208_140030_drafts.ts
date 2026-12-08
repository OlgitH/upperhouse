import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_cottages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cottages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_experiences_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__experiences_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_reviews_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__reviews_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_cottage_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cottage_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_experience_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__experience_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_spa_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__spa_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_packages_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__packages_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_location_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__location_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_reviews_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__reviews_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_contact_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_settings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__settings_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "_cottages_v_version_layout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"items" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cottages_v_version_facilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"items" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cottages_v_version_rates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"nights" numeric,
  	"low" numeric,
  	"mid" numeric,
  	"high" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cottages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_name" varchar,
  	"version_menu_note" varchar,
  	"version_strapline" varchar,
  	"version_sleeps" numeric,
  	"version_sleeps_extra" numeric,
  	"version_bedrooms" varchar,
  	"version_bathrooms" varchar,
  	"version_dogs" varchar,
  	"version_intro" varchar,
  	"version_hero_id" integer,
  	"version_card_id" integer,
  	"version_phone_title_size" numeric,
  	"version_outdoor" varchar,
  	"version_accessibility" varchar,
  	"version_floor_plan_image_id" integer,
  	"version_floor_plan_heading" varchar,
  	"version_floor_plan_intro" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__cottages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_cottages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_experiences_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_experiences_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_body" varchar,
  	"version_photo_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__experiences_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_reviews_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_cottage_id" integer,
  	"version_date" varchar,
  	"version_quote" varchar,
  	"version_ratings_comfort" numeric,
  	"version_ratings_cleanliness" numeric,
  	"version_ratings_equipment" numeric,
  	"version_ratings_location" numeric,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__reviews_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_home_v_version_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_phone_title_size" numeric,
  	"version_hero_cottages_button" varchar,
  	"version_hero_spa_button" varchar,
  	"version_cottages_statement" varchar,
  	"version_cottages_card_link" varchar,
  	"version_spa_image_id" integer,
  	"version_spa_eyebrow" varchar,
  	"version_spa_heading" varchar,
  	"version_spa_text" varchar,
  	"version_spa_button" varchar,
  	"version_about_heading" varchar,
  	"version_about_body" varchar,
  	"version_about_button" varchar,
  	"version_about_image_id" integer,
  	"version_packages_heading" varchar,
  	"version_packages_text" varchar,
  	"version_packages_button" varchar,
  	"version_quote_review_id" integer,
  	"version_quote_attribution" varchar,
  	"version_quote_button" varchar,
  	"version_bottom_image_id" integer,
  	"version__status" "enum__home_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_cottage_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_list_heading" varchar,
  	"version_explore_label" varchar,
  	"version_availability_label" varchar,
  	"version_facts_sleeps" varchar,
  	"version_facts_sleeps_extra" varchar,
  	"version_facts_bedrooms" varchar,
  	"version_facts_bathrooms" varchar,
  	"version_facts_dogs" varchar,
  	"version_floor_plan_label" varchar,
  	"version_facilities_heading" varchar,
  	"version_outdoor_heading" varchar,
  	"version_accessibility_heading" varchar,
  	"version_reviews_eyebrow" varchar,
  	"version_reviews_heading" varchar,
  	"version_reviews_button" varchar,
  	"version_cross_sell_bigger" varchar,
  	"version_cross_sell_smaller" varchar,
  	"version_cross_sell_link" varchar,
  	"version_booking_heading" varchar,
  	"version_booking_intro" varchar,
  	"version_booking_extras" varchar,
  	"version_booking_terms" varchar,
  	"version_booking_submit" varchar,
  	"version_booking_reassurance" varchar,
  	"version_booking_thanks_title" varchar,
  	"version_booking_thanks_text" varchar,
  	"version_rates_eyebrow" varchar,
  	"version_rates_heading" varchar,
  	"version_rates_intro" varchar,
  	"version_rates_nights" varchar,
  	"version_rates_low" varchar,
  	"version_rates_mid" varchar,
  	"version_rates_high" varchar,
  	"version_rates_footnote" varchar,
  	"version__status" "enum__cottage_pages_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_experience_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_phone_title_size" numeric,
  	"version_intro" varchar,
  	"version_read_more" varchar,
  	"version_bottom_image_id" integer,
  	"version_detail_more_info" varchar,
  	"version_detail_all_button" varchar,
  	"version_detail_more_heading" varchar,
  	"version__status" "enum__experience_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_spa_page_v_version_sauna_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"price" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_spa_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_phone_title_size" numeric,
  	"version_lead" varchar,
  	"version_body" varchar,
  	"version_image_id" integer,
  	"version_sauna_title" varchar,
  	"version_sauna_subtitle" varchar,
  	"version_sauna_included" varchar,
  	"version_sauna_note" varchar,
  	"version_treatments_title" varchar,
  	"version_treatments_body" varchar,
  	"version_treatments_link_label" varchar,
  	"version_treatments_link_url" varchar,
  	"version_movement_title" varchar,
  	"version_movement_body" varchar,
  	"version_banner_text" varchar,
  	"version_banner_contact_button" varchar,
  	"version_banner_email_button" varchar,
  	"version__status" "enum__spa_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_spa_page_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_packages_page_v_version_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"items" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_phone_title_size" numeric,
  	"version_intro" varchar,
  	"version_document_heading" varchar,
  	"version_document_text" varchar,
  	"version_document_url" varchar,
  	"version_document_view_button" varchar,
  	"version_document_email_button" varchar,
  	"version_bottom_image_id" integer,
  	"version__status" "enum__packages_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_location_page_v_version_driving" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_location_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_phone_title_size" numeric,
  	"version_lead" varchar,
  	"version_satnav_label" varchar,
  	"version_satnav_postcode" varchar,
  	"version_satnav_note" varchar,
  	"version_satnav_what3words_label" varchar,
  	"version_train_title" varchar,
  	"version_train_text" varchar,
  	"version_bottom_image_id" integer,
  	"version__status" "enum__location_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_reviews_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_phone_title_size" numeric,
  	"version_all_filter" varchar,
  	"version__status" "enum__reviews_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_contact_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_phone_title_size" numeric,
  	"version_intro" varchar,
  	"version_labels_email" varchar,
  	"version_labels_phone" varchar,
  	"version_labels_address" varchar,
  	"version_labels_what3words" varchar,
  	"version_labels_google_maps" varchar,
  	"version_labels_what3words_link" varchar,
  	"version_booking_heading" varchar,
  	"version_booking_text" varchar,
  	"version_booking_packages_button" varchar,
  	"version_bottom_image_id" integer,
  	"version__status" "enum__contact_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_settings_v_version_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"show_cottages" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_name" varchar,
  	"version_title_suffix" varchar,
  	"version_description" varchar,
  	"version_logo_id" integer,
  	"version_email" varchar,
  	"version_enquiry_email" varchar,
  	"version_phone" varchar,
  	"version_address" varchar,
  	"version_what3words" varchar,
  	"version_lat" numeric,
  	"version_lng" numeric,
  	"version_menu_email_label" varchar,
  	"version_footer_email_label" varchar,
  	"version_footer_phone_label" varchar,
  	"version_footer_note" varchar,
  	"version_copyright" varchar,
  	"version_book_now_label" varchar,
  	"version_check_availability_label" varchar,
  	"version_extras_eyebrow" varchar,
  	"version_extras_heading" varchar,
  	"version_extras_text_before" varchar,
  	"version_extras_link_text" varchar,
  	"version_extras_text_after" varchar,
  	"version_extras_items" varchar,
  	"version__status" "enum__settings_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "cottages_layout" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "cottages_layout" ALTER COLUMN "items" DROP NOT NULL;
  ALTER TABLE "cottages_facilities" ALTER COLUMN "items" DROP NOT NULL;
  ALTER TABLE "cottages_rates" ALTER COLUMN "nights" DROP NOT NULL;
  ALTER TABLE "cottages_rates" ALTER COLUMN "low" DROP NOT NULL;
  ALTER TABLE "cottages_rates" ALTER COLUMN "mid" DROP NOT NULL;
  ALTER TABLE "cottages_rates" ALTER COLUMN "high" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "menu_note" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "strapline" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "sleeps" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "sleeps_extra" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "bedrooms" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "bathrooms" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "dogs" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "hero_id" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "card_id" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "outdoor" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "accessibility" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "floor_plan_image_id" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "floor_plan_heading" DROP NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "floor_plan_intro" DROP NOT NULL;
  ALTER TABLE "experiences_links" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "experiences_links" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "summary" DROP NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "photo_id" DROP NOT NULL;
  ALTER TABLE "reviews" ALTER COLUMN "cottage_id" DROP NOT NULL;
  ALTER TABLE "reviews" ALTER COLUMN "date" DROP NOT NULL;
  ALTER TABLE "reviews" ALTER COLUMN "quote" DROP NOT NULL;
  ALTER TABLE "home_tiles" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "home_tiles" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "home_tiles" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "home_tiles" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "hero_image_id" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "hero_title" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "hero_cottages_button" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "hero_spa_button" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "cottages_statement" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "cottages_card_link" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_image_id" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_eyebrow" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_heading" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_text" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_button" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "about_heading" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "about_body" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "about_button" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "about_image_id" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "packages_heading" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "packages_text" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "packages_button" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "quote_attribution" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "quote_button" DROP NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "bottom_image_id" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "seo_title" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "seo_description" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "list_heading" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "explore_label" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "availability_label" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_sleeps" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_sleeps_extra" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_bedrooms" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_bathrooms" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_dogs" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "floor_plan_label" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facilities_heading" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "outdoor_heading" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "accessibility_heading" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "reviews_eyebrow" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "reviews_heading" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "reviews_button" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "cross_sell_bigger" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "cross_sell_smaller" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "cross_sell_link" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_heading" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_intro" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_extras" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_terms" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_submit" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_reassurance" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_thanks_title" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_thanks_text" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_eyebrow" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_heading" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_intro" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_nights" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_low" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_mid" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_high" DROP NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_footnote" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "seo_title" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "seo_description" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "hero_image_id" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "hero_title" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "read_more" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "bottom_image_id" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "detail_more_info" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "detail_all_button" DROP NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "detail_more_heading" DROP NOT NULL;
  ALTER TABLE "spa_page_sauna_prices" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "spa_page_sauna_prices" ALTER COLUMN "price" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "seo_title" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "seo_description" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "hero_image_id" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "hero_title" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "lead" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "sauna_title" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "sauna_subtitle" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "sauna_included" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "sauna_note" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "treatments_title" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "treatments_body" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "treatments_link_label" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "treatments_link_url" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "movement_title" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "movement_body" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "banner_text" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "banner_contact_button" DROP NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "banner_email_button" DROP NOT NULL;
  ALTER TABLE "packages_page_groups" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "packages_page_groups" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "packages_page_groups" ALTER COLUMN "items" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "seo_title" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "seo_description" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "hero_image_id" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "hero_title" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "document_heading" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "document_text" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "document_view_button" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "document_email_button" DROP NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "bottom_image_id" DROP NOT NULL;
  ALTER TABLE "location_page_driving" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "location_page_driving" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "seo_title" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "seo_description" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "hero_image_id" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "hero_title" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "lead" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "satnav_label" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "satnav_postcode" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "satnav_note" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "satnav_what3words_label" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "train_title" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "train_text" DROP NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "bottom_image_id" DROP NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "seo_title" DROP NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "seo_description" DROP NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "hero_image_id" DROP NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "hero_title" DROP NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "all_filter" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "seo_title" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "seo_description" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "hero_image_id" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "hero_title" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_email" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_phone" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_address" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_what3words" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_google_maps" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_what3words_link" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "booking_heading" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "booking_text" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "booking_packages_button" DROP NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "bottom_image_id" DROP NOT NULL;
  ALTER TABLE "settings_nav" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "settings_nav" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "title_suffix" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "email" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "phone" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "address" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "what3words" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "lat" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "lng" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "menu_email_label" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "footer_email_label" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "footer_phone_label" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "footer_note" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "copyright" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "book_now_label" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "check_availability_label" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_eyebrow" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_heading" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_text_before" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_link_text" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_text_after" DROP NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_items" DROP NOT NULL;
  ALTER TABLE "cottages" ADD COLUMN "_status" "enum_cottages_status" DEFAULT 'draft';
  ALTER TABLE "experiences" ADD COLUMN "_status" "enum_experiences_status" DEFAULT 'draft';
  ALTER TABLE "reviews" ADD COLUMN "_status" "enum_reviews_status" DEFAULT 'draft';
  ALTER TABLE "home" ADD COLUMN "_status" "enum_home_status" DEFAULT 'draft';
  ALTER TABLE "cottage_pages" ADD COLUMN "_status" "enum_cottage_pages_status" DEFAULT 'draft';
  ALTER TABLE "experience_page" ADD COLUMN "_status" "enum_experience_page_status" DEFAULT 'draft';
  ALTER TABLE "spa_page" ADD COLUMN "_status" "enum_spa_page_status" DEFAULT 'draft';
  ALTER TABLE "packages_page" ADD COLUMN "_status" "enum_packages_page_status" DEFAULT 'draft';
  ALTER TABLE "location_page" ADD COLUMN "_status" "enum_location_page_status" DEFAULT 'draft';
  ALTER TABLE "reviews_page" ADD COLUMN "_status" "enum_reviews_page_status" DEFAULT 'draft';
  ALTER TABLE "contact_page" ADD COLUMN "_status" "enum_contact_page_status" DEFAULT 'draft';
  ALTER TABLE "settings" ADD COLUMN "_status" "enum_settings_status" DEFAULT 'draft';
  ALTER TABLE "_cottages_v_version_layout" ADD CONSTRAINT "_cottages_v_version_layout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cottages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cottages_v_version_facilities" ADD CONSTRAINT "_cottages_v_version_facilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cottages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cottages_v_version_rates" ADD CONSTRAINT "_cottages_v_version_rates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cottages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cottages_v" ADD CONSTRAINT "_cottages_v_parent_id_cottages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cottages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cottages_v" ADD CONSTRAINT "_cottages_v_version_hero_id_media_id_fk" FOREIGN KEY ("version_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cottages_v" ADD CONSTRAINT "_cottages_v_version_card_id_media_id_fk" FOREIGN KEY ("version_card_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cottages_v" ADD CONSTRAINT "_cottages_v_version_floor_plan_image_id_media_id_fk" FOREIGN KEY ("version_floor_plan_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cottages_v_rels" ADD CONSTRAINT "_cottages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_cottages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cottages_v_rels" ADD CONSTRAINT "_cottages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experiences_v_version_links" ADD CONSTRAINT "_experiences_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_experiences_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experiences_v" ADD CONSTRAINT "_experiences_v_parent_id_experiences_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experiences"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experiences_v" ADD CONSTRAINT "_experiences_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v" ADD CONSTRAINT "_reviews_v_parent_id_reviews_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v" ADD CONSTRAINT "_reviews_v_version_cottage_id_cottages_id_fk" FOREIGN KEY ("version_cottage_id") REFERENCES "public"."cottages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_tiles" ADD CONSTRAINT "_home_v_version_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_tiles" ADD CONSTRAINT "_home_v_version_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_spa_image_id_media_id_fk" FOREIGN KEY ("version_spa_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_about_image_id_media_id_fk" FOREIGN KEY ("version_about_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_quote_review_id_reviews_id_fk" FOREIGN KEY ("version_quote_review_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_bottom_image_id_media_id_fk" FOREIGN KEY ("version_bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experience_page_v" ADD CONSTRAINT "_experience_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experience_page_v" ADD CONSTRAINT "_experience_page_v_version_bottom_image_id_media_id_fk" FOREIGN KEY ("version_bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_spa_page_v_version_sauna_prices" ADD CONSTRAINT "_spa_page_v_version_sauna_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_spa_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_spa_page_v" ADD CONSTRAINT "_spa_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_spa_page_v" ADD CONSTRAINT "_spa_page_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_spa_page_v_rels" ADD CONSTRAINT "_spa_page_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_spa_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_spa_page_v_rels" ADD CONSTRAINT "_spa_page_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_page_v_version_groups" ADD CONSTRAINT "_packages_page_v_version_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_page_v" ADD CONSTRAINT "_packages_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_page_v" ADD CONSTRAINT "_packages_page_v_version_bottom_image_id_media_id_fk" FOREIGN KEY ("version_bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_location_page_v_version_driving" ADD CONSTRAINT "_location_page_v_version_driving_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_location_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_location_page_v" ADD CONSTRAINT "_location_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_location_page_v" ADD CONSTRAINT "_location_page_v_version_bottom_image_id_media_id_fk" FOREIGN KEY ("version_bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_page_v" ADD CONSTRAINT "_reviews_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_page_v" ADD CONSTRAINT "_contact_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_page_v" ADD CONSTRAINT "_contact_page_v_version_bottom_image_id_media_id_fk" FOREIGN KEY ("version_bottom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_settings_v_version_nav" ADD CONSTRAINT "_settings_v_version_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v" ADD CONSTRAINT "_settings_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "_cottages_v_version_layout_order_idx" ON "_cottages_v_version_layout" USING btree ("_order");
  CREATE INDEX "_cottages_v_version_layout_parent_id_idx" ON "_cottages_v_version_layout" USING btree ("_parent_id");
  CREATE INDEX "_cottages_v_version_facilities_order_idx" ON "_cottages_v_version_facilities" USING btree ("_order");
  CREATE INDEX "_cottages_v_version_facilities_parent_id_idx" ON "_cottages_v_version_facilities" USING btree ("_parent_id");
  CREATE INDEX "_cottages_v_version_rates_order_idx" ON "_cottages_v_version_rates" USING btree ("_order");
  CREATE INDEX "_cottages_v_version_rates_parent_id_idx" ON "_cottages_v_version_rates" USING btree ("_parent_id");
  CREATE INDEX "_cottages_v_parent_idx" ON "_cottages_v" USING btree ("parent_id");
  CREATE INDEX "_cottages_v_version_version__order_idx" ON "_cottages_v" USING btree ("version__order");
  CREATE INDEX "_cottages_v_version_version_slug_idx" ON "_cottages_v" USING btree ("version_slug");
  CREATE INDEX "_cottages_v_version_version_hero_idx" ON "_cottages_v" USING btree ("version_hero_id");
  CREATE INDEX "_cottages_v_version_version_card_idx" ON "_cottages_v" USING btree ("version_card_id");
  CREATE INDEX "_cottages_v_version_floor_plan_version_floor_plan_image_idx" ON "_cottages_v" USING btree ("version_floor_plan_image_id");
  CREATE INDEX "_cottages_v_version_version_updated_at_idx" ON "_cottages_v" USING btree ("version_updated_at");
  CREATE INDEX "_cottages_v_version_version_created_at_idx" ON "_cottages_v" USING btree ("version_created_at");
  CREATE INDEX "_cottages_v_version_version__status_idx" ON "_cottages_v" USING btree ("version__status");
  CREATE INDEX "_cottages_v_created_at_idx" ON "_cottages_v" USING btree ("created_at");
  CREATE INDEX "_cottages_v_updated_at_idx" ON "_cottages_v" USING btree ("updated_at");
  CREATE INDEX "_cottages_v_latest_idx" ON "_cottages_v" USING btree ("latest");
  CREATE INDEX "_cottages_v_rels_order_idx" ON "_cottages_v_rels" USING btree ("order");
  CREATE INDEX "_cottages_v_rels_parent_idx" ON "_cottages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_cottages_v_rels_path_idx" ON "_cottages_v_rels" USING btree ("path");
  CREATE INDEX "_cottages_v_rels_media_id_idx" ON "_cottages_v_rels" USING btree ("media_id");
  CREATE INDEX "_experiences_v_version_links_order_idx" ON "_experiences_v_version_links" USING btree ("_order");
  CREATE INDEX "_experiences_v_version_links_parent_id_idx" ON "_experiences_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_experiences_v_parent_idx" ON "_experiences_v" USING btree ("parent_id");
  CREATE INDEX "_experiences_v_version_version__order_idx" ON "_experiences_v" USING btree ("version__order");
  CREATE INDEX "_experiences_v_version_version_slug_idx" ON "_experiences_v" USING btree ("version_slug");
  CREATE INDEX "_experiences_v_version_version_photo_idx" ON "_experiences_v" USING btree ("version_photo_id");
  CREATE INDEX "_experiences_v_version_version_updated_at_idx" ON "_experiences_v" USING btree ("version_updated_at");
  CREATE INDEX "_experiences_v_version_version_created_at_idx" ON "_experiences_v" USING btree ("version_created_at");
  CREATE INDEX "_experiences_v_version_version__status_idx" ON "_experiences_v" USING btree ("version__status");
  CREATE INDEX "_experiences_v_created_at_idx" ON "_experiences_v" USING btree ("created_at");
  CREATE INDEX "_experiences_v_updated_at_idx" ON "_experiences_v" USING btree ("updated_at");
  CREATE INDEX "_experiences_v_latest_idx" ON "_experiences_v" USING btree ("latest");
  CREATE INDEX "_reviews_v_parent_idx" ON "_reviews_v" USING btree ("parent_id");
  CREATE INDEX "_reviews_v_version_version__order_idx" ON "_reviews_v" USING btree ("version__order");
  CREATE INDEX "_reviews_v_version_version_cottage_idx" ON "_reviews_v" USING btree ("version_cottage_id");
  CREATE INDEX "_reviews_v_version_version_updated_at_idx" ON "_reviews_v" USING btree ("version_updated_at");
  CREATE INDEX "_reviews_v_version_version_created_at_idx" ON "_reviews_v" USING btree ("version_created_at");
  CREATE INDEX "_reviews_v_version_version__status_idx" ON "_reviews_v" USING btree ("version__status");
  CREATE INDEX "_reviews_v_created_at_idx" ON "_reviews_v" USING btree ("created_at");
  CREATE INDEX "_reviews_v_updated_at_idx" ON "_reviews_v" USING btree ("updated_at");
  CREATE INDEX "_reviews_v_latest_idx" ON "_reviews_v" USING btree ("latest");
  CREATE INDEX "_home_v_version_tiles_order_idx" ON "_home_v_version_tiles" USING btree ("_order");
  CREATE INDEX "_home_v_version_tiles_parent_id_idx" ON "_home_v_version_tiles" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_tiles_image_idx" ON "_home_v_version_tiles" USING btree ("image_id");
  CREATE INDEX "_home_v_version_hero_version_hero_image_idx" ON "_home_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_home_v_version_spa_version_spa_image_idx" ON "_home_v" USING btree ("version_spa_image_id");
  CREATE INDEX "_home_v_version_about_version_about_image_idx" ON "_home_v" USING btree ("version_about_image_id");
  CREATE INDEX "_home_v_version_quote_version_quote_review_idx" ON "_home_v" USING btree ("version_quote_review_id");
  CREATE INDEX "_home_v_version_version_bottom_image_idx" ON "_home_v" USING btree ("version_bottom_image_id");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  CREATE INDEX "_cottage_pages_v_version_version__status_idx" ON "_cottage_pages_v" USING btree ("version__status");
  CREATE INDEX "_cottage_pages_v_created_at_idx" ON "_cottage_pages_v" USING btree ("created_at");
  CREATE INDEX "_cottage_pages_v_updated_at_idx" ON "_cottage_pages_v" USING btree ("updated_at");
  CREATE INDEX "_cottage_pages_v_latest_idx" ON "_cottage_pages_v" USING btree ("latest");
  CREATE INDEX "_experience_page_v_version_hero_version_hero_image_idx" ON "_experience_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_experience_page_v_version_version_bottom_image_idx" ON "_experience_page_v" USING btree ("version_bottom_image_id");
  CREATE INDEX "_experience_page_v_version_version__status_idx" ON "_experience_page_v" USING btree ("version__status");
  CREATE INDEX "_experience_page_v_created_at_idx" ON "_experience_page_v" USING btree ("created_at");
  CREATE INDEX "_experience_page_v_updated_at_idx" ON "_experience_page_v" USING btree ("updated_at");
  CREATE INDEX "_experience_page_v_latest_idx" ON "_experience_page_v" USING btree ("latest");
  CREATE INDEX "_spa_page_v_version_sauna_prices_order_idx" ON "_spa_page_v_version_sauna_prices" USING btree ("_order");
  CREATE INDEX "_spa_page_v_version_sauna_prices_parent_id_idx" ON "_spa_page_v_version_sauna_prices" USING btree ("_parent_id");
  CREATE INDEX "_spa_page_v_version_hero_version_hero_image_idx" ON "_spa_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_spa_page_v_version_version_image_idx" ON "_spa_page_v" USING btree ("version_image_id");
  CREATE INDEX "_spa_page_v_version_version__status_idx" ON "_spa_page_v" USING btree ("version__status");
  CREATE INDEX "_spa_page_v_created_at_idx" ON "_spa_page_v" USING btree ("created_at");
  CREATE INDEX "_spa_page_v_updated_at_idx" ON "_spa_page_v" USING btree ("updated_at");
  CREATE INDEX "_spa_page_v_latest_idx" ON "_spa_page_v" USING btree ("latest");
  CREATE INDEX "_spa_page_v_rels_order_idx" ON "_spa_page_v_rels" USING btree ("order");
  CREATE INDEX "_spa_page_v_rels_parent_idx" ON "_spa_page_v_rels" USING btree ("parent_id");
  CREATE INDEX "_spa_page_v_rels_path_idx" ON "_spa_page_v_rels" USING btree ("path");
  CREATE INDEX "_spa_page_v_rels_media_id_idx" ON "_spa_page_v_rels" USING btree ("media_id");
  CREATE INDEX "_packages_page_v_version_groups_order_idx" ON "_packages_page_v_version_groups" USING btree ("_order");
  CREATE INDEX "_packages_page_v_version_groups_parent_id_idx" ON "_packages_page_v_version_groups" USING btree ("_parent_id");
  CREATE INDEX "_packages_page_v_version_hero_version_hero_image_idx" ON "_packages_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_packages_page_v_version_version_bottom_image_idx" ON "_packages_page_v" USING btree ("version_bottom_image_id");
  CREATE INDEX "_packages_page_v_version_version__status_idx" ON "_packages_page_v" USING btree ("version__status");
  CREATE INDEX "_packages_page_v_created_at_idx" ON "_packages_page_v" USING btree ("created_at");
  CREATE INDEX "_packages_page_v_updated_at_idx" ON "_packages_page_v" USING btree ("updated_at");
  CREATE INDEX "_packages_page_v_latest_idx" ON "_packages_page_v" USING btree ("latest");
  CREATE INDEX "_location_page_v_version_driving_order_idx" ON "_location_page_v_version_driving" USING btree ("_order");
  CREATE INDEX "_location_page_v_version_driving_parent_id_idx" ON "_location_page_v_version_driving" USING btree ("_parent_id");
  CREATE INDEX "_location_page_v_version_hero_version_hero_image_idx" ON "_location_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_location_page_v_version_version_bottom_image_idx" ON "_location_page_v" USING btree ("version_bottom_image_id");
  CREATE INDEX "_location_page_v_version_version__status_idx" ON "_location_page_v" USING btree ("version__status");
  CREATE INDEX "_location_page_v_created_at_idx" ON "_location_page_v" USING btree ("created_at");
  CREATE INDEX "_location_page_v_updated_at_idx" ON "_location_page_v" USING btree ("updated_at");
  CREATE INDEX "_location_page_v_latest_idx" ON "_location_page_v" USING btree ("latest");
  CREATE INDEX "_reviews_page_v_version_hero_version_hero_image_idx" ON "_reviews_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_reviews_page_v_version_version__status_idx" ON "_reviews_page_v" USING btree ("version__status");
  CREATE INDEX "_reviews_page_v_created_at_idx" ON "_reviews_page_v" USING btree ("created_at");
  CREATE INDEX "_reviews_page_v_updated_at_idx" ON "_reviews_page_v" USING btree ("updated_at");
  CREATE INDEX "_reviews_page_v_latest_idx" ON "_reviews_page_v" USING btree ("latest");
  CREATE INDEX "_contact_page_v_version_hero_version_hero_image_idx" ON "_contact_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_contact_page_v_version_version_bottom_image_idx" ON "_contact_page_v" USING btree ("version_bottom_image_id");
  CREATE INDEX "_contact_page_v_version_version__status_idx" ON "_contact_page_v" USING btree ("version__status");
  CREATE INDEX "_contact_page_v_created_at_idx" ON "_contact_page_v" USING btree ("created_at");
  CREATE INDEX "_contact_page_v_updated_at_idx" ON "_contact_page_v" USING btree ("updated_at");
  CREATE INDEX "_contact_page_v_latest_idx" ON "_contact_page_v" USING btree ("latest");
  CREATE INDEX "_settings_v_version_nav_order_idx" ON "_settings_v_version_nav" USING btree ("_order");
  CREATE INDEX "_settings_v_version_nav_parent_id_idx" ON "_settings_v_version_nav" USING btree ("_parent_id");
  CREATE INDEX "_settings_v_version_version_logo_idx" ON "_settings_v" USING btree ("version_logo_id");
  CREATE INDEX "_settings_v_version_version__status_idx" ON "_settings_v" USING btree ("version__status");
  CREATE INDEX "_settings_v_created_at_idx" ON "_settings_v" USING btree ("created_at");
  CREATE INDEX "_settings_v_updated_at_idx" ON "_settings_v" USING btree ("updated_at");
  CREATE INDEX "_settings_v_latest_idx" ON "_settings_v" USING btree ("latest");
  CREATE INDEX "cottages__status_idx" ON "cottages" USING btree ("_status");
  CREATE INDEX "experiences__status_idx" ON "experiences" USING btree ("_status");
  CREATE INDEX "reviews__status_idx" ON "reviews" USING btree ("_status");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE INDEX "cottage_pages__status_idx" ON "cottage_pages" USING btree ("_status");
  CREATE INDEX "experience_page__status_idx" ON "experience_page" USING btree ("_status");
  CREATE INDEX "spa_page__status_idx" ON "spa_page" USING btree ("_status");
  CREATE INDEX "packages_page__status_idx" ON "packages_page" USING btree ("_status");
  CREATE INDEX "location_page__status_idx" ON "location_page" USING btree ("_status");
  CREATE INDEX "reviews_page__status_idx" ON "reviews_page" USING btree ("_status");
  CREATE INDEX "contact_page__status_idx" ON "contact_page" USING btree ("_status");
  CREATE INDEX "settings__status_idx" ON "settings" USING btree ("_status");`)

  // Everything that exists before drafts is already live, so it must not become a draft.
  await db.execute(sql`
   UPDATE "cottages" SET "_status" = 'published';
   UPDATE "experiences" SET "_status" = 'published';
   UPDATE "reviews" SET "_status" = 'published';
   UPDATE "home" SET "_status" = 'published';
   UPDATE "cottage_pages" SET "_status" = 'published';
   UPDATE "experience_page" SET "_status" = 'published';
   UPDATE "spa_page" SET "_status" = 'published';
   UPDATE "packages_page" SET "_status" = 'published';
   UPDATE "location_page" SET "_status" = 'published';
   UPDATE "reviews_page" SET "_status" = 'published';
   UPDATE "contact_page" SET "_status" = 'published';
   UPDATE "settings" SET "_status" = 'published';
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_cottages_v_version_layout" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cottages_v_version_facilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cottages_v_version_rates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cottages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cottages_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_experiences_v_version_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_experiences_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cottage_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_experience_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_spa_page_v_version_sauna_prices" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_spa_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_spa_page_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_page_v_version_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_location_page_v_version_driving" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_location_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_contact_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_settings_v_version_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_settings_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_cottages_v_version_layout" CASCADE;
  DROP TABLE "_cottages_v_version_facilities" CASCADE;
  DROP TABLE "_cottages_v_version_rates" CASCADE;
  DROP TABLE "_cottages_v" CASCADE;
  DROP TABLE "_cottages_v_rels" CASCADE;
  DROP TABLE "_experiences_v_version_links" CASCADE;
  DROP TABLE "_experiences_v" CASCADE;
  DROP TABLE "_reviews_v" CASCADE;
  DROP TABLE "_home_v_version_tiles" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "_cottage_pages_v" CASCADE;
  DROP TABLE "_experience_page_v" CASCADE;
  DROP TABLE "_spa_page_v_version_sauna_prices" CASCADE;
  DROP TABLE "_spa_page_v" CASCADE;
  DROP TABLE "_spa_page_v_rels" CASCADE;
  DROP TABLE "_packages_page_v_version_groups" CASCADE;
  DROP TABLE "_packages_page_v" CASCADE;
  DROP TABLE "_location_page_v_version_driving" CASCADE;
  DROP TABLE "_location_page_v" CASCADE;
  DROP TABLE "_reviews_page_v" CASCADE;
  DROP TABLE "_contact_page_v" CASCADE;
  DROP TABLE "_settings_v_version_nav" CASCADE;
  DROP TABLE "_settings_v" CASCADE;
  DROP INDEX "cottages__status_idx";
  DROP INDEX "experiences__status_idx";
  DROP INDEX "reviews__status_idx";
  DROP INDEX "home__status_idx";
  DROP INDEX "cottage_pages__status_idx";
  DROP INDEX "experience_page__status_idx";
  DROP INDEX "spa_page__status_idx";
  DROP INDEX "packages_page__status_idx";
  DROP INDEX "location_page__status_idx";
  DROP INDEX "reviews_page__status_idx";
  DROP INDEX "contact_page__status_idx";
  DROP INDEX "settings__status_idx";
  ALTER TABLE "cottages_layout" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "cottages_layout" ALTER COLUMN "items" SET NOT NULL;
  ALTER TABLE "cottages_facilities" ALTER COLUMN "items" SET NOT NULL;
  ALTER TABLE "cottages_rates" ALTER COLUMN "nights" SET NOT NULL;
  ALTER TABLE "cottages_rates" ALTER COLUMN "low" SET NOT NULL;
  ALTER TABLE "cottages_rates" ALTER COLUMN "mid" SET NOT NULL;
  ALTER TABLE "cottages_rates" ALTER COLUMN "high" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "menu_note" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "strapline" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "sleeps" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "sleeps_extra" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "bedrooms" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "bathrooms" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "dogs" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "hero_id" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "card_id" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "outdoor" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "accessibility" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "floor_plan_image_id" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "floor_plan_heading" SET NOT NULL;
  ALTER TABLE "cottages" ALTER COLUMN "floor_plan_intro" SET NOT NULL;
  ALTER TABLE "experiences_links" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "experiences_links" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "summary" SET NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "experiences" ALTER COLUMN "photo_id" SET NOT NULL;
  ALTER TABLE "reviews" ALTER COLUMN "cottage_id" SET NOT NULL;
  ALTER TABLE "reviews" ALTER COLUMN "date" SET NOT NULL;
  ALTER TABLE "reviews" ALTER COLUMN "quote" SET NOT NULL;
  ALTER TABLE "home_tiles" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "home_tiles" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "home_tiles" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "home_tiles" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "hero_image_id" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "hero_title" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "hero_cottages_button" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "hero_spa_button" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "cottages_statement" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "cottages_card_link" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_image_id" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_eyebrow" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_heading" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_text" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "spa_button" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "about_heading" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "about_body" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "about_button" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "about_image_id" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "packages_heading" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "packages_text" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "packages_button" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "quote_attribution" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "quote_button" SET NOT NULL;
  ALTER TABLE "home" ALTER COLUMN "bottom_image_id" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "seo_title" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "seo_description" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "list_heading" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "explore_label" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "availability_label" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_sleeps" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_sleeps_extra" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_bedrooms" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_bathrooms" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facts_dogs" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "floor_plan_label" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "facilities_heading" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "outdoor_heading" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "accessibility_heading" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "reviews_eyebrow" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "reviews_heading" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "reviews_button" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "cross_sell_bigger" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "cross_sell_smaller" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "cross_sell_link" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_heading" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_intro" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_extras" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_terms" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_submit" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_reassurance" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_thanks_title" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "booking_thanks_text" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_eyebrow" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_heading" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_intro" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_nights" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_low" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_mid" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_high" SET NOT NULL;
  ALTER TABLE "cottage_pages" ALTER COLUMN "rates_footnote" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "seo_title" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "seo_description" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "hero_image_id" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "hero_title" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "read_more" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "bottom_image_id" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "detail_more_info" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "detail_all_button" SET NOT NULL;
  ALTER TABLE "experience_page" ALTER COLUMN "detail_more_heading" SET NOT NULL;
  ALTER TABLE "spa_page_sauna_prices" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "spa_page_sauna_prices" ALTER COLUMN "price" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "seo_title" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "seo_description" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "hero_image_id" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "hero_title" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "lead" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "sauna_title" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "sauna_subtitle" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "sauna_included" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "sauna_note" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "treatments_title" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "treatments_body" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "treatments_link_label" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "treatments_link_url" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "movement_title" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "movement_body" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "banner_text" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "banner_contact_button" SET NOT NULL;
  ALTER TABLE "spa_page" ALTER COLUMN "banner_email_button" SET NOT NULL;
  ALTER TABLE "packages_page_groups" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "packages_page_groups" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "packages_page_groups" ALTER COLUMN "items" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "seo_title" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "seo_description" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "hero_image_id" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "hero_title" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "document_heading" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "document_text" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "document_view_button" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "document_email_button" SET NOT NULL;
  ALTER TABLE "packages_page" ALTER COLUMN "bottom_image_id" SET NOT NULL;
  ALTER TABLE "location_page_driving" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "location_page_driving" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "seo_title" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "seo_description" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "hero_image_id" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "hero_title" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "lead" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "satnav_label" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "satnav_postcode" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "satnav_note" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "satnav_what3words_label" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "train_title" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "train_text" SET NOT NULL;
  ALTER TABLE "location_page" ALTER COLUMN "bottom_image_id" SET NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "seo_title" SET NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "seo_description" SET NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "hero_image_id" SET NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "hero_title" SET NOT NULL;
  ALTER TABLE "reviews_page" ALTER COLUMN "all_filter" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "seo_title" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "seo_description" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "hero_image_id" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "hero_title" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_email" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_phone" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_address" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_what3words" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_google_maps" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "labels_what3words_link" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "booking_heading" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "booking_text" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "booking_packages_button" SET NOT NULL;
  ALTER TABLE "contact_page" ALTER COLUMN "bottom_image_id" SET NOT NULL;
  ALTER TABLE "settings_nav" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "settings_nav" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "title_suffix" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "email" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "phone" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "address" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "what3words" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "lat" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "lng" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "menu_email_label" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "footer_email_label" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "footer_phone_label" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "footer_note" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "copyright" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "book_now_label" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "check_availability_label" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_eyebrow" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_heading" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_text_before" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_link_text" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_text_after" SET NOT NULL;
  ALTER TABLE "settings" ALTER COLUMN "extras_items" SET NOT NULL;
  ALTER TABLE "cottages" DROP COLUMN "_status";
  ALTER TABLE "experiences" DROP COLUMN "_status";
  ALTER TABLE "reviews" DROP COLUMN "_status";
  ALTER TABLE "home" DROP COLUMN "_status";
  ALTER TABLE "cottage_pages" DROP COLUMN "_status";
  ALTER TABLE "experience_page" DROP COLUMN "_status";
  ALTER TABLE "spa_page" DROP COLUMN "_status";
  ALTER TABLE "packages_page" DROP COLUMN "_status";
  ALTER TABLE "location_page" DROP COLUMN "_status";
  ALTER TABLE "reviews_page" DROP COLUMN "_status";
  ALTER TABLE "contact_page" DROP COLUMN "_status";
  ALTER TABLE "settings" DROP COLUMN "_status";
  DROP TYPE "public"."enum_cottages_status";
  DROP TYPE "public"."enum__cottages_v_version_status";
  DROP TYPE "public"."enum_experiences_status";
  DROP TYPE "public"."enum__experiences_v_version_status";
  DROP TYPE "public"."enum_reviews_status";
  DROP TYPE "public"."enum__reviews_v_version_status";
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_version_status";
  DROP TYPE "public"."enum_cottage_pages_status";
  DROP TYPE "public"."enum__cottage_pages_v_version_status";
  DROP TYPE "public"."enum_experience_page_status";
  DROP TYPE "public"."enum__experience_page_v_version_status";
  DROP TYPE "public"."enum_spa_page_status";
  DROP TYPE "public"."enum__spa_page_v_version_status";
  DROP TYPE "public"."enum_packages_page_status";
  DROP TYPE "public"."enum__packages_page_v_version_status";
  DROP TYPE "public"."enum_location_page_status";
  DROP TYPE "public"."enum__location_page_v_version_status";
  DROP TYPE "public"."enum_reviews_page_status";
  DROP TYPE "public"."enum__reviews_page_v_version_status";
  DROP TYPE "public"."enum_contact_page_status";
  DROP TYPE "public"."enum__contact_page_v_version_status";
  DROP TYPE "public"."enum_settings_status";
  DROP TYPE "public"."enum__settings_v_version_status";`)
}
