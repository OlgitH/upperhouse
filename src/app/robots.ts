import type { MetadataRoute } from "next";

/** Everything public may be crawled. Hosts other than the real domain are kept out of search by a header (next.config.ts). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: "https://www.upperhouseandspa.co.uk/sitemap.xml",
  };
}
