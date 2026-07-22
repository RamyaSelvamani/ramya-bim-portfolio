import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/** Required by `output: "export"` — metadata routes must be resolved at build time. */
export const dynamic = "force-static";

/** Emitted as a static sitemap.xml during `next build`. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      /* Trailing slash to match the canonical URL — `trailingSlash: true`
         means the canonical form is the directory URL. */
      url: `${siteConfig.url}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
