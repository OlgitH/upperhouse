import { postgresAdapter } from "@payloadcms/db-postgres";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";
import { Bookings, Cottages, Downloads, Enquiries, Experiences, Media, Reviews, Users } from "./payload/collections";
import { globals } from "./payload/globals";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  admin: {
    user: Users.slug,
    // One fixed theme: the brand colours in app/(payload)/custom.css are built on it.
    theme: "dark",
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " | Upper House admin" },
  },
  collections: [Cottages, Experiences, Reviews, Downloads, Media, Bookings, Enquiries, Users],
  globals,
  secret: process.env.PAYLOAD_SECRET || "",
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL || "" },
    // Schema changes always go through migrations, locally and live.
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  plugins: [
    // Vercel has no permanent disk, so images go to Blob storage there. Locally they are saved in /media.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Same database columns with or without a token, so migrations made locally match the live site.
      alwaysInsertFields: true,
      collections: { media: { disablePayloadAccessControl: true }, downloads: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      // Uploads go straight from the browser, avoiding Vercel's 4.5MB request limit.
      clientUploads: true,
    }),
  ],
});
