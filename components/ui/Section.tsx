import type { ReactNode } from "react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  /** Two-digit index rendered as a technical annotation, e.g. "02". */
  index: string;
  /** Uppercase micro-label, e.g. "Technical Expertise". */
  eyebrow: string;
  /** The section's h2. */
  title: string;
  /** Optional introductory paragraph. */
  lede?: string;
  children: ReactNode;
  /** Recessed background, used to separate adjacent sections. */
  tone?: "canvas" | "surface";
  className?: string;
}

/**
 * The structural unit of the page.
 *
 * Uses an editorial two-column header on large screens — annotation left,
 * heading right — which is what gives the page its engineering-document
 * character rather than a stack of centred marketing headlines.
 */
export function Section({
  id,
  index,
  eyebrow,
  title,
  lede,
  children,
  tone = "canvas",
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t border-hairline py-[var(--spacing-section)] ${
        tone === "surface" ? "bg-surface" : "bg-canvas"
      } ${className}`}
    >
      <Container>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <p className="label-mono">
                <span className="text-accent">{index}</span>
                <span className="mx-2 text-hairline-strong" aria-hidden="true">
                  /
                </span>
                {eyebrow}
              </p>
            </div>

            <div className="lg:col-span-9">
              <h2
                id={`${id}-heading`}
                className="max-w-3xl text-balance text-h2 font-semibold text-ink"
              >
                {title}
              </h2>
              {lede ? (
                <p className="mt-5 max-w-2xl text-lede text-ink-muted">{lede}</p>
              ) : null}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 md:mt-16">{children}</div>
      </Container>
    </section>
  );
}
