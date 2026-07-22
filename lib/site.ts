/**
 * Site and deployment configuration.
 *
 * ⚠️ ONE VALUE TO REPLACE — `GITHUB_USERNAME` below. It drives the canonical
 * URL, Open Graph tags, sitemap.xml and robots.txt. Nothing else needs editing.
 */
const GITHUB_USERNAME = "RamyaSelvamani";

/**
 * GitHub repository name. A project repo is served from `/<repo>`.
 * Must match the actual repository — renaming it on GitHub means changing
 * this line and `NEXT_PUBLIC_BASE_PATH` in .github/workflows/deploy.yml.
 */
export const REPOSITORY = "ramya-bim-portfolio";

/**
 * Path prefix the site is served under, following GitHub's own convention:
 *
 *   <user>.github.io  → user site, served at the domain root      → ""
 *   anything else     → project site, served at /<repo>           → "/<repo>"
 *
 * NEXT_PUBLIC_BASE_PATH overrides it (the deploy workflow derives the same
 * value from the real repository name, so a rename cannot desynchronise the
 * two). Set it to "" for a custom domain.
 *
 * NEXT_PUBLIC_* variables are inlined at build time, so this resolves
 * identically on the server and in the browser.
 */
const conventionalBasePath = REPOSITORY.endsWith(".github.io")
  ? ""
  : `/${REPOSITORY}`;

export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? conventionalBasePath;

/**
 * Origin only — no path. Used as the metadata base.
 * Lowercased because GitHub Pages always serves the host in lower case; the
 * canonical tag is normalised the same way, and the two must agree or search
 * engines see two URLs for one page.
 */
export const siteOrigin = `https://${GITHUB_USERNAME.toLowerCase()}.github.io`;

/** Full public URL of the site, including any base path. */
export const siteUrl = `${siteOrigin}${basePath}`;

/**
 * Prefixes a root-relative asset path with the base path.
 *
 * `next/link` and `next/image` apply the base path themselves, but plain
 * anchors (the résumé download) and metadata URLs do not — they must use this.
 */
export function withBasePath(path: string): string {
  return `${basePath}${path}`;
}

export const siteConfig = {
  url: siteUrl,
  title: "Ramya S — BIM Automation Developer | Revit API (C#) Specialist",
  /** 154 characters — under the ~155 limit search engines truncate at. */
  description:
    "BIM Automation Developer and Revit API (C#) specialist building production plug-ins for structural formwork automation at LTM on L&T Construction projects.",
  /**
   * Search relevance for the roles this profile actually matches.
   * Deliberately short — a long list reads as keyword stuffing and is ignored.
   */
  keywords: [
    "BIM Automation Developer",
    "Revit API Developer",
    "BIM Software Engineer",
    "C# Revit Developer",
    "Construction Technology Engineer",
    "Revit Plugin Development",
    "Formwork Automation",
  ],
} as const;

/** Anchor targets for the primary navigation. Order defines the page order. */
export const navigation = [
  { href: "#expertise", label: "Expertise" },
  { href: "#projects", label: "Projects" },
  { href: "#principles", label: "Principles" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
