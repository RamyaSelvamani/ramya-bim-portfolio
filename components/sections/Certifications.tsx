import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { certifications } from "@/lib/content";

/**
 * Certifications — names only.
 *
 * The résumé lists these five by name and nothing else. Issuer, year,
 * credential ID and verification URL are deliberately absent rather than
 * guessed at.
 *
 * The card layout already reserves the space those details will occupy: add
 * optional `issuer`, `year` and `url` fields to `certifications` in
 * lib/content.ts and render them in the marked slot below — no layout change
 * is required.
 */
export function Certifications() {
  return (
    <Section
      id="certifications"
      index="07"
      eyebrow="Certifications"
      title="Certifications."
      lede="Held certifications, as listed on the résumé."
    >
      {/* Discrete bordered cards rather than a gap-px grid: five items across
          three columns leaves a sixth cell empty, and a shared background
          would render that gap as a visible grey block. */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certification, i) => (
          <li key={certification}>
            <Reveal
              delay={(i % 3) * 0.04}
              className="h-full border border-hairline bg-canvas p-6 lg:p-7"
            >
              <span
                aria-hidden="true"
                className="block h-px w-8 bg-accent"
              />
              <h3 className="mt-5 text-[0.9375rem] leading-snug font-semibold text-ink">
                {certification}
              </h3>
              {/* Issuer, year and credential link render here once verified —
                  the card already has room for them. */}
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
