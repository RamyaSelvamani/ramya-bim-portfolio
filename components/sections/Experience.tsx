import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { experience } from "@/lib/content";

/** Career record as a scannable table — one row per role. */
export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Experience"
      title="3+ years of software engineering, converging on BIM."
      tone="surface"
    >
      <ol className="border-t border-hairline">
        {experience.map((role, i) => (
          <li key={role.id}>
            <Reveal
              delay={i === 0 ? 0 : 0.03}
              className="grid gap-x-8 gap-y-2 border-b border-hairline py-4 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <p className="label-mono">{role.period}</p>
                {role.current ? (
                  <p className="mt-1.5 inline-flex items-center gap-2 text-xs font-medium text-accent">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    Current
                  </p>
                ) : null}
              </div>

              <div className="lg:col-span-9">
                <h3 className="text-[0.9375rem] font-semibold text-ink">
                  {role.title}
                  <span className="font-normal text-ink-muted">
                    {" · "}
                    {role.company}
                    {role.client ? ` (Client: ${role.client})` : ""}
                  </span>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {role.summary}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
