import { Container } from "@/components/ui/Container";
import { Monogram } from "@/components/ui/Monogram";
import { profile } from "@/lib/content";
import { withBasePath } from "@/lib/site";

/**
 * Single compact bar. The previous three-column footer duplicated the primary
 * navigation and the contact section directly above it.
 */
export function SiteFooter() {
  /* Evaluated at build time — the site is statically exported. */
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-surface py-8">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Monogram />
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-ink">
                {profile.name}
              </span>
              <span className="block font-mono text-[0.6875rem] text-ink-subtle">
                {profile.role} · {profile.location}
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${profile.email}`}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              Email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={withBasePath(profile.resumePath)}
              download
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              Résumé
            </a>
            <span className="font-mono text-[0.6875rem] text-ink-subtle">
              © {year}
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
