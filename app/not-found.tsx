import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "Page not found",
};

/**
 * Exported to out/404.html, which GitHub Pages serves for unmatched paths.
 * `next/link` applies the base path automatically.
 */
export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label-mono">
        <span className="text-accent">404</span>
        <span className="mx-2 text-hairline-strong" aria-hidden="true">
          /
        </span>
        Not found
      </p>
      <h1 className="mt-6 max-w-2xl text-h2 font-semibold text-balance text-ink">
        That page doesn&rsquo;t exist.
      </h1>
      <p className="mt-5 max-w-xl text-lede text-ink-muted">
        The link may be out of date. Everything on this site lives on a single
        page.
      </p>
      <div className="mt-9">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-colors duration-200 hover:bg-accent-hover"
        >
          Return to the portfolio
        </Link>
      </div>
    </Container>
  );
}
