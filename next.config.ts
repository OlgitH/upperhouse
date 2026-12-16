import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

/**
 * Redirects from the legacy upperhouseandspa.co.uk .html URLs so existing
 * links and search rankings carry over to the new structure.
 */
const legacyRedirects = [
  ["/index.html", "/"],
  ["/stay.html", "/cottages"],
  ["/stay/starlight-cottage.html", "/cottages/starlight-cottage"],
  ["/stay/black-hill-barn.html", "/cottages/black-hill-barn"],
  ["/reservations.html", "/cottages"],
  ["/experience.html", "/experience"],
  ["/experience/star-gazing.html", "/experience/stargazing"],
  ["/experience/craswall.html", "/experience/craswall"],
  ["/experience/walking-holidays.html", "/experience/walking"],
  ["/experience/cycling.html", "/experience/cycling"],
  ["/revive/sauna.html", "/spa"],
  ["/stories.html", "/reviews"],
  ["/stories/what-our-guests-say.html", "/reviews"],
  ["/directions.html", "/location"],
  ["/contact.html", "/contact"],
  ["/terms-conditions.html", "/terms"],
  // No equivalent page on the new site
  ["/history.html", "/location"],
  ["/packing-tips.html", "/cottages"],
  // Old section folders (the old site redirected these to a trailing slash)
  ["/stay", "/cottages"],
  ["/revive", "/spa"],
  ["/stories", "/reviews"],
  // Short-lived names used by older versions of the site
  ["/stay/hayloft.html", "/cottages/starlight-cottage"],
  ["/stay/long-barn.html", "/cottages/black-hill-barn"],
] as const;

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        // Only our own CSS: the Payload admin ships its CSS ready built.
        condition: { not: "foreign" },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    localPatterns: [{ pathname: "/api/media/file/**" }],
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  /**
   * Search engines may only index the real domain. Everywhere else (staging, previews, local) says "noindex",
   * and this lifts by itself once the domain points here. Deliberately a header rather than a robots.txt block:
   * a crawler has to be able to fetch a page to be told not to list it.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        missing: [{ type: "host", value: "(www\\.)?upperhouseandspa\\.co\\.uk" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
