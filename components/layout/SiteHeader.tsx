"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Monogram } from "@/components/ui/Monogram";
import { profile } from "@/lib/content";
import { navigation, withBasePath } from "@/lib/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  /* Hairline + blur appear only once the page has moved, so the hero reads
     as a single uninterrupted surface on load. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Highlight the section currently occupying the middle of the viewport, so
     the reader always knows where they are in a long single-page document. */
  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    /* Track the full visible set rather than reacting to individual entries:
       callbacks only report *changes*, so scrolling back to the top would
       otherwise leave the last section highlighted forever. */
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = navigation.find(({ href }) =>
          visible.has(href.slice(1)),
        );
        setActiveId(current ? current.href.slice(1) : "");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Escape closes the mobile menu — expected of any disclosure. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      data-print-hide
      className={`sticky top-0 z-50 bg-canvas/85 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "border-b border-hairline" : "border-b border-transparent"
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 md:h-20">
          {/* Identity */}
          <a
            href="#top"
            className="flex items-center gap-3 rounded-sm"
            aria-label={`${profile.name} — back to top`}
          >
            <Monogram />
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-semibold tracking-tight text-ink">
                {profile.name}
              </span>
              <span className="block font-mono text-[0.6875rem] text-ink-subtle">
                {profile.role}
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navigation.map(({ href, label }) => {
                const isActive = activeId === href.slice(1);
                return (
                  <li key={href}>
                    <a
                      href={href}
                      aria-current={isActive ? "true" : undefined}
                      className={`text-sm transition-colors duration-200 hover:text-ink ${
                        isActive ? "text-ink" : "text-ink-muted"
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={withBasePath(profile.resumePath)}
              download
              className="hidden rounded-sm border border-hairline-strong px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-surface sm:inline-flex"
            >
              Résumé
            </a>

            {/* Mobile disclosure */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              /* 44×44 minimum touch target (Apple HIG / WCAG). */
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-hairline text-ink lg:hidden"
            >
              <span className="sr-only">
                {menuOpen ? "Close menu" : "Open menu"}
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M4 4l10 10M14 4L4 14" />
                ) : (
                  <path d="M2 5h14M2 9h14M2 13h14" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile navigation panel */}
      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Primary"
          className="border-t border-hairline bg-canvas lg:hidden"
        >
          <Container>
            <ul className="flex flex-col py-2">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-hairline py-4 text-sm text-ink-muted last:border-b-0 hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={withBasePath(profile.resumePath)}
                  download
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 text-sm font-medium text-accent"
                >
                  Download résumé (PDF)
                </a>
              </li>
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
