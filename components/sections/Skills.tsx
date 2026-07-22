import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { education, languages, skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <Section
      id="skills"
      index="06"
      eyebrow="Skills & Education"
      title="The wider engineering toolkit."
      lede="Full-stack foundations behind the BIM work — the languages, frameworks and platforms used across production systems."
      tone="surface"
    >
      {/* Technical skills */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} delay={i * 0.04}>
            <h3 className="label-mono border-t border-hairline pt-4">
              {group.label}
            </h3>
            <div className="mt-5">
              <TagList items={group.items} label={group.label} />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Education and spoken languages */}
      <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <h3 className="label-mono border-t border-hairline pt-4">
            Education
          </h3>
          <ul className="mt-6 space-y-6">
            {education.map((item) => (
              <li key={item.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="text-base font-semibold tracking-tight text-ink">
                    {item.qualification}
                  </h4>
                  <span className="font-mono text-sm text-accent tabular-nums">
                    {item.result}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-ink-muted">
                  {item.institution}
                </p>
                {"distinction" in item && item.distinction ? (
                  <p className="mt-1.5 text-sm font-medium text-ink">
                    {item.distinction}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-5">
          <h3 className="label-mono border-t border-hairline pt-4">
            Languages
          </h3>
          <div className="mt-6">
            <TagList items={languages} label="Spoken languages" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
