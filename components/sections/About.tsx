import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { interests, summary } from "@/lib/content";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="Profile"
      title="A software engineer specialising in BIM."
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7 lg:col-start-4">
          <p className="text-lede text-pretty text-ink-muted">{summary}</p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-9 lg:col-start-4">
          <h3 className="label-mono">Areas of ongoing interest</h3>
          <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {interests.map(({ title, description }) => (
              <li key={title} className="border-t border-hairline pt-4">
                <h4 className="text-sm font-semibold text-ink">{title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
