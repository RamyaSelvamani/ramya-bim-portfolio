import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { certifications } from "@/lib/content";

/**
 * ⚠️ INTENTIONALLY NOT RENDERED.
 *
 * The résumé lists five certifications by name only — no issuing body, no year,
 * no credential URL. Unverifiable credentials read as weaker than none at all
 * to a technical reviewer, so this section is held back until those details are
 * supplied.
 *
 * To enable: import and place `<Certifications />` in app/page.tsx (after
 * `<Skills />`), renumber the sections that follow it, and add its anchor to
 * `navigation` in lib/site.ts. Extend `certifications` in lib/content.ts to
 * carry issuer, year and URL before doing so.
 */
export function Certifications() {
  return (
    <Section
      id="certifications"
      index="--"
      eyebrow="Certifications"
      title="Certifications."
    >
      <ul className="grid gap-x-12 gap-y-3 sm:grid-cols-2">
        {certifications.map((certification, i) => (
          <li key={certification}>
            <Reveal delay={(i % 2) * 0.04} className="flex gap-3.5">
              <span
                aria-hidden="true"
                className="mt-2.5 h-px w-3 shrink-0 bg-hairline-strong"
              />
              <span className="text-[0.9375rem] leading-relaxed text-ink-muted">
                {certification}
              </span>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
