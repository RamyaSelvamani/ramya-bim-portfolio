import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { expertise } from "@/lib/content";

export function Expertise() {
  return (
    <Section
      id="expertise"
      index="02"
      eyebrow="Technical Expertise"
      title="Where the engineering depth sits."
      lede="Six areas that define day-to-day work on the plug-in suite — from the Revit API surface itself through to how the tools reach engineers' machines."
      tone="surface"
    >
      <ul className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map(({ id, title, description }, i) => (
          <li key={id} className="bg-canvas">
            <Reveal
              delay={(i % 3) * 0.05}
              className="flex h-full flex-col p-7 lg:p-8"
            >
              <span className="label-mono text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {description}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
