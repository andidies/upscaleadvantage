import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, METADATA_BASE } from "@/config/site";

/** Preview builds block crawlers. Production must set SITE_URL and ALLOW_INDEXING=true. */
export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEXING) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", METADATA_BASE).toString(),
  };
}
