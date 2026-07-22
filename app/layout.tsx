import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { languages, profile } from "@/lib/content";
import { siteConfig, siteOrigin, siteUrl, withBasePath } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const ogImageUrl = withBasePath("/og.png");

export const metadata: Metadata = {
  /* Origin only. Paths below already carry the base path, and a leading-slash
     URL resolved against a base *with* a path would silently drop it. */
  metadataBase: new URL(siteOrigin),
  title: {
    default: siteConfig.title,
    template: `%s — ${profile.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} — ${profile.role}`,
    title: siteConfig.title,
    description: siteConfig.description,
    /**
     * Served as a real .png rather than Next's extensionless
     * `opengraph-image` route: GitHub Pages types files by extension, and
     * social crawlers reject the `application/octet-stream` it would return.
     */
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.role}, ${profile.specialism}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

/**
 * Schema.org Person graph.
 * Every field is drawn from the résumé (plus the spoken languages the
 * candidate supplied) — this is what lets a recruiter's search for
 * "Revit API developer" surface the site with meaningful context.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: siteConfig.description,
  url: siteUrl,
  image: `${siteOrigin}${ogImageUrl}`,
  email: `mailto:${profile.email}`,
  telephone: profile.phoneHref,
  sameAs: [profile.linkedin, profile.github],
  knowsLanguage: [...languages],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  worksFor: { "@type": "Organization", name: "LTM" },
  hasOccupation: {
    "@type": "Occupation",
    name: "BIM Automation Developer",
    occupationalCategory: "15-1252.00", // Software Developers (O*NET-SOC)
    skills:
      "Revit API, C#, .NET, WPF, formwork automation, BIM data integration",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Dr. MGR Janaki College for Women" },
    { "@type": "CollegeOrUniversity", name: "SDNB Vaishnav College for Women" },
  ],
  knowsAbout: [
    "Revit API",
    "C#",
    "BIM Automation",
    "Formwork Automation",
    "WPF",
    ".NET",
    "Python",
    "FastAPI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      /* Next.js 16 only manages scroll-behavior when this attribute is set. */
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        {/* Keyboard users must be able to bypass the navigation. */}
        <a
          href="#main"
          className="sr-only rounded-sm bg-accent px-4 py-2 text-sm font-medium text-accent-ink focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60]"
        >
          Skip to main content
        </a>

        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />

        <script
          type="application/ld+json"
          /* Static, build-time constant — no user input is interpolated. */
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
