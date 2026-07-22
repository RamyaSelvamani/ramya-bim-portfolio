import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { projects } from "@/lib/case-studies";

/**
 * Selected work — four compact cards.
 *
 * A recruiter scans for what was built and what it was built with, so each
 * card carries exactly that. The workflow section below supplies the visuals.
 */
export function Projects() {
  return (
    <Section
      id="projects"
      index="01"
      eyebrow="Selected Work"
      title="Production Revit API plug-ins."
      lede="Built and maintained at LTM on L&T Construction projects, across a 30,000+ line C# codebase."
    >
      <ul className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        {projects.map((project, i) => (
          <li key={project.id}>
            <Reveal
              delay={(i % 2) * 0.05}
              className="flex h-full flex-col border border-hairline bg-surface-raised p-5 lg:p-6"
            >
              <p className="label-mono">
                <span className="text-accent">{project.index}</span>
                <span className="mx-2 text-hairline-strong" aria-hidden="true">
                  /
                </span>
                {project.system}
              </p>

              <h3 className="mt-4 text-base font-semibold tracking-tight text-ink">
                {project.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                {project.summary}
              </p>

              <div className="mt-5">
                <TagList
                  items={project.stack}
                  label={`Technologies used in ${project.system}`}
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
