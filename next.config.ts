import type { NextConfig } from "next";
import { basePath } from "./lib/site";

const nextConfig: NextConfig = {
  /**
   * GitHub Pages serves plain static files — there is no Node server and no
   * image optimizer, so the site is fully pre-rendered into `out/` at build.
   */
  output: "export",

  /**
   * The repository `ramya-portfolio` is a project repo, so Pages serves it
   * from `https://<user>.github.io/ramya-portfolio/`. Both values come from
   * lib/site.ts, which reads NEXT_PUBLIC_BASE_PATH — set it to "" when
   * deploying to a user site or a custom domain and everything still resolves.
   *
   * An empty string is not a valid basePath, hence the conditional spread.
   */
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),

  /** Emits `/section/index.html` so static hosts resolve directory URLs unaided. */
  trailingSlash: true,

  /** The default loader requires a server; static export must opt out. */
  images: { unoptimized: true },
};

export default nextConfig;
