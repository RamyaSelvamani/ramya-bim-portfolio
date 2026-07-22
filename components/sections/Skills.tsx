import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import {
  certifications,
  education,
  expertise,
  languages,
  skillGroups,
} from "@/lib/content";

/**
 * Expertise, stack and credentials in a single block.
 *
 * These were three separate sections; a recruiter reads them as one answer to
 * "what does she know", so they are presented as one.
 */
export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Expertise"
      title="BIM automation, end to end."
      tone="surface"
    >
      {/* BIM & automation specialisms — the differentiating skills */}
      <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((area, i) => (
          <li key={area.id}>
            <Reveal
              delay={(i % 3) * 0.04}
              className="border-t border-hairline pt-4"
            >
              <h3 className="text-[0.9375rem] font-semibold text-ink">
                {area.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {area.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Supporting stack */}
      {/* Two columns even on the narrowest screens — these are short tag
          lists, and stacking them four deep doubles the scroll for no gain. */}
      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4 lg:gap-8">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} delay={i * 0.03}>
            <h3 className="label-mono border-t border-hairline pt-4">
              {group.label}
            </h3>
            <div className="mt-4">
              <TagList items={group.items} label={group.label} />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Credentials */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h3 className="label-mono border-t border-hairline pt-4">
            Education
          </h3>
          <ul className="mt-4 space-y-2.5">
            {education.map((item) => (
              <li key={item.id} className="text-sm">
                <span className="font-semibold text-ink">
                  {item.qualification}
                </span>
                <span className="text-ink-muted">
                  {" — "}
                  {item.result}
                  {"distinction" in item && item.distinction
                    ? `, ${item.distinction}`
                    : ""}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.04} className="lg:col-span-5">
          <h3 className="label-mono border-t border-hairline pt-4">
            Certifications
          </h3>
          <div className="mt-4">
            <TagList items={certifications} label="Certifications" />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-2">
          <h3 className="label-mono border-t border-hairline pt-4">
            Languages
          </h3>
          <div className="mt-4">
            <TagList items={languages} label="Spoken languages" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
