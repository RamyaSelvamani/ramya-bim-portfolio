import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <Section
      id="experience"
      index="05"
      eyebrow="Professional Experience"
      title="3+ years of software engineering, converging on BIM."
      lede="From ASP.NET and Laravel product work to Python automation, and now Revit API plug-in development for structural formwork."
    >
      <ol className="space-y-0">
        {experience.map((role, i) => (
          <li key={role.id}>
            <Reveal
              delay={i === 0 ? 0 : 0.03}
              className="grid gap-6 border-t border-hairline py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
            >
              {/* Period column */}
              <div className="lg:col-span-3">
                <p className="label-mono">{role.period}</p>
                {role.current ? (
                  <p className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-accent">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    Current role
                  </p>
                ) : null}
              </div>

              {/* Role and record */}
              <div className="lg:col-span-9">
                <h3 className="text-h3 font-semibold text-ink">{role.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">
                  <span className="font-medium text-ink">{role.company}</span>
                  {role.client ? (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>Client: {role.client}</span>
                    </>
                  ) : null}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-px w-3 shrink-0 bg-hairline-strong"
                      />
                      <span className="text-[0.9375rem] leading-relaxed text-ink-muted">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
