import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_awards_status" AS ENUM('draft', 'published');
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum__awards_v_published_locale" AS ENUM('id-ID', 'en-US');
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum__awards_v_version_status" AS ENUM('draft', 'published');
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    CREATE TABLE IF NOT EXISTS "awards" (
      "id" serial PRIMARY KEY NOT NULL,
      "name" varchar,
      "name_en" varchar,
      "year" numeric,
      "given_by" varchar,
      "givenby_en" varchar,
      "description" varchar,
      "description_en" varchar,
      "photo_id" integer,
      "sort_order" numeric DEFAULT 0,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "awards_locales" (
      "_status" "enum_awards_status" DEFAULT 'draft',
      "id" serial PRIMARY KEY NOT NULL,
      "_locale" "_locales" NOT NULL,
      "_parent_id" integer NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "_awards_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_name" varchar,
      "version_name_en" varchar,
      "version_year" numeric,
      "version_given_by" varchar,
      "version_givenby_en" varchar,
      "version_description" varchar,
      "version_description_en" varchar,
      "version_photo_id" integer,
      "version_sort_order" numeric DEFAULT 0,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "snapshot" boolean,
      "published_locale" "enum__awards_v_published_locale",
      "latest" boolean,
      "autosave" boolean
    );

    CREATE TABLE IF NOT EXISTS "_awards_v_locales" (
      "version__status" "enum__awards_v_version_status" DEFAULT 'draft',
      "id" serial PRIMARY KEY NOT NULL,
      "_locale" "_locales" NOT NULL,
      "_parent_id" integer NOT NULL
    );

    DO $$ BEGIN
      ALTER TABLE "awards" ADD CONSTRAINT "awards_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    DO $$ BEGIN
      ALTER TABLE "awards_locales" ADD CONSTRAINT "awards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."awards"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    DO $$ BEGIN
      ALTER TABLE "_awards_v" ADD CONSTRAINT "_awards_v_parent_id_awards_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."awards"("id") ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    DO $$ BEGIN
      ALTER TABLE "_awards_v" ADD CONSTRAINT "_awards_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    DO $$ BEGIN
      ALTER TABLE "_awards_v_locales" ADD CONSTRAINT "_awards_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_awards_v"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "awards_id" integer;

    DO $$ BEGIN
      ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_awards_fk" FOREIGN KEY ("awards_id") REFERENCES "public"."awards"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;

    CREATE INDEX IF NOT EXISTS "awards_photo_idx" ON "awards" USING btree ("photo_id");
    CREATE INDEX IF NOT EXISTS "awards_sort_order_idx" ON "awards" USING btree ("sort_order");
    CREATE INDEX IF NOT EXISTS "awards_updated_at_idx" ON "awards" USING btree ("updated_at");
    CREATE INDEX IF NOT EXISTS "awards_created_at_idx" ON "awards" USING btree ("created_at");
    CREATE INDEX IF NOT EXISTS "awards__status_idx" ON "awards_locales" USING btree ("_status","_locale");
    CREATE UNIQUE INDEX IF NOT EXISTS "awards_locales_locale_parent_id_unique" ON "awards_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX IF NOT EXISTS "_awards_v_parent_idx" ON "_awards_v" USING btree ("parent_id");
    CREATE INDEX IF NOT EXISTS "_awards_v_version_version_photo_idx" ON "_awards_v" USING btree ("version_photo_id");
    CREATE INDEX IF NOT EXISTS "_awards_v_version_version_sort_order_idx" ON "_awards_v" USING btree ("version_sort_order");
    CREATE INDEX IF NOT EXISTS "_awards_v_version_version_updated_at_idx" ON "_awards_v" USING btree ("version_updated_at");
    CREATE INDEX IF NOT EXISTS "_awards_v_version_version_created_at_idx" ON "_awards_v" USING btree ("version_created_at");
    CREATE INDEX IF NOT EXISTS "_awards_v_created_at_idx" ON "_awards_v" USING btree ("created_at");
    CREATE INDEX IF NOT EXISTS "_awards_v_updated_at_idx" ON "_awards_v" USING btree ("updated_at");
    CREATE INDEX IF NOT EXISTS "_awards_v_snapshot_idx" ON "_awards_v" USING btree ("snapshot");
    CREATE INDEX IF NOT EXISTS "_awards_v_published_locale_idx" ON "_awards_v" USING btree ("published_locale");
    CREATE INDEX IF NOT EXISTS "_awards_v_latest_idx" ON "_awards_v" USING btree ("latest");
    CREATE INDEX IF NOT EXISTS "_awards_v_autosave_idx" ON "_awards_v" USING btree ("autosave");
    CREATE INDEX IF NOT EXISTS "_awards_v_version_version__status_idx" ON "_awards_v_locales" USING btree ("version__status","_locale");
    CREATE UNIQUE INDEX IF NOT EXISTS "_awards_v_locales_locale_parent_id_unique" ON "_awards_v_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_awards_id_idx" ON "payload_locked_documents_rels" USING btree ("awards_id");
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_awards_fk";
    ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "awards_id";
    DROP TABLE IF EXISTS "_awards_v_locales" CASCADE;
    DROP TABLE IF EXISTS "_awards_v" CASCADE;
    DROP TABLE IF EXISTS "awards_locales" CASCADE;
    DROP TABLE IF EXISTS "awards" CASCADE;
    DROP TYPE IF EXISTS "public"."enum__awards_v_version_status";
    DROP TYPE IF EXISTS "public"."enum__awards_v_published_locale";
    DROP TYPE IF EXISTS "public"."enum_awards_status";
  `)
}
