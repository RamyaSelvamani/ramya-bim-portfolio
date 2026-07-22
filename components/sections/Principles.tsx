import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { principles } from "@/lib/principles";

/**
 * Engineering Principles.
 *
 * Each principle is shown next to the résumé line that evidences it, so every
 * statement is verifiable against the record rather than asserted.
 */
export function Principles() {
  return (
    <Section
      id="principles"
      index="04"
      eyebrow="Engineering Principles"
      title="How the work is approached."
      lede="Each principle below is paired with the line from the record that evidences it."
      tone="surface"
    >
      <ul className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
        {principles.map((principle, i) => (
          <li key={principle.id}>
            <Reveal delay={(i % 2) * 0.05} className="border-t border-hairline pt-6">
              <h3 className="text-base font-semibold tracking-tight text-ink">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-muted">
                {principle.statement}
              </p>

              <figure className="mt-5">
                <figcaption className="label-mono">From the record</figcaption>
                <blockquote className="mt-2.5 border-l border-hairline-strong pl-4 text-sm leading-relaxed text-ink-subtle">
                  {principle.evidence}
                </blockquote>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
