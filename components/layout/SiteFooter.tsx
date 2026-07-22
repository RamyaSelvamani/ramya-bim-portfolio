import { Container } from "@/components/ui/Container";
import { Monogram } from "@/components/ui/Monogram";
import { profile } from "@/lib/content";
import { navigation, withBasePath } from "@/lib/site";

export function SiteFooter() {
  /* Evaluated at build time — the site is statically exported. */
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-surface py-14">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Monogram />
              <span className="leading-tight">
                <span className="block text-sm font-semibold tracking-tight text-ink">
                  {profile.name}
                </span>
                <span className="block font-mono text-[0.6875rem] text-ink-subtle">
                  {profile.role} · {profile.specialism}
                </span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              Revit API (C#) plug-in development for structural formwork
              automation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <nav aria-label="Footer">
              <h2 className="label-mono">Sections</h2>
              <ul className="mt-4 space-y-3">
                {navigation.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="label-mono">Contact</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm break-all text-ink-muted transition-colors hover:text-ink"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={withBasePath(profile.resumePath)}
                    download
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    Résumé (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-hairline pt-6">
          <p className="font-mono text-[0.6875rem] text-ink-subtle">
            © {year} {profile.name} · {profile.location}
          </p>
        </div>
      </Container>
    </footer>
  );
}
