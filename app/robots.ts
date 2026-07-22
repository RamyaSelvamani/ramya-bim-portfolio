import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/** Required by `output: "export"` — metadata routes must be resolved at build time. */
export const dynamic = "force-static";

/** Emitted as a static robots.txt during `next build`. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
