import { CaseFigure } from "@/components/ui/CaseFigure";
import { FormworkIsometric } from "@/components/ui/FormworkIsometric";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { caseStudies } from "@/lib/case-studies";

/** A labelled prose block within a case study. */
function Brief({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <h4 className="label-mono">{label}</h4>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
        {children}
      </p>
    </div>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Featured Projects"
      title="Four engineering case studies from the production plug-in suite."
      lede="Developed and maintained at LTM on L&T Construction projects. Each study sets out the problem, the engineering challenge, the solution and what was delivered."
    >
      {/* Reference plate: what a slab formwork assembly is, drawn in isometric.
          Original artwork illustrating the domain — explicitly labelled as a
          reference diagram so it is never mistaken for project output. */}
      <Reveal className="mb-8 overflow-hidden border border-hairline bg-surface-sunken lg:mb-10">
        <div className="grid lg:grid-cols-12">
          <div className="flex items-center justify-center p-8 lg:col-span-8 lg:p-10">
            <FormworkIsometric className="w-full max-w-2xl text-ink opacity-45" />
          </div>
          <div className="flex flex-col justify-center border-t border-hairline p-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:p-10">
            <p className="label-mono">Reference diagram</p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">
              The assembly these plug-ins place: a plywood deck over secondary
              and primary beams, carried on props with four-way heads.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-subtle">
              Drawn for reference — not project output.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="space-y-8 lg:space-y-10">
        {caseStudies.map((study, i) => (
          <Reveal key={study.id} delay={i === 0 ? 0 : 0.04}>
            <article
              /* Addressable, so an individual case study can be linked to. */
              id={study.id}
              aria-labelledby={`${study.id}-title`}
              className="border border-hairline bg-surface-raised shadow-[var(--shadow-card)]"
            >
              {/* Drawing-sheet header: identifier left, provenance right */}
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-hairline px-6 py-4 lg:px-10">
                <p className="label-mono">
                  <span className="text-accent">{study.index}</span>
                  <span className="mx-2 text-hairline-strong" aria-hidden="true">
                    /
                  </span>
                  {study.system}
                </p>
                <p className="label-mono">{study.context}</p>
              </div>

              <div className="p-6 lg:p-10">
                <h3
                  id={`${study.id}-title`}
                  className="max-w-2xl text-h3 font-semibold text-ink"
                >
                  {study.title}
                </h3>

                <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* The situation */}
                  <div className="space-y-7 lg:col-span-5">
                    <Brief label="Problem">{study.problem}</Brief>
                    <Brief label="Engineering challenge">
                      {study.challenge}
                    </Brief>
                  </div>

                  {/* The response */}
                  <div className="space-y-7 lg:col-span-7">
                    <Brief label="Solution">{study.solution}</Brief>

                    <div>
                      <h4 className="label-mono">Technical approach</h4>
                      <ol className="mt-4 space-y-3.5">
                        {study.approach.map((step, stepIndex) => (
                          <li key={step} className="flex gap-4">
                            <span
                              aria-hidden="true"
                              className="mt-px shrink-0 font-mono text-[0.6875rem] text-ink-subtle tabular-nums"
                            >
                              {String(stepIndex + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[0.9375rem] leading-relaxed text-ink-muted">
                              {step}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h4 className="label-mono mb-4">Technologies</h4>
                      <TagList
                        items={study.stack}
                        label={`Technologies used in ${study.system}`}
                      />
                    </div>
                  </div>
                </div>

                {/* What shipped */}
                <div className="mt-10 border-l-2 border-accent bg-accent-soft px-5 py-4 lg:px-6 lg:py-5">
                  <h4 className="label-mono text-accent">Deliverable</h4>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink">
                    {study.deliverable}
                  </p>
                </div>

                {/* Figures — labelled frames until real assets are supplied */}
                {study.media.length > 0 ? (
                  <div className="mt-10 border-t border-hairline pt-10">
                    <h4 className="label-mono mb-5">Figures</h4>
                    <div className="grid items-start gap-6 sm:grid-cols-2">
                      {study.media.map((slot) => (
                        <div
                          key={slot.id}
                          /* Diagrams carry real content, so they lead at full
                             width; pending frames pair up beneath them. */
                          className={
                            slot.kind === "diagram" ? "sm:col-span-2" : undefined
                          }
                        >
                          <CaseFigure slot={slot} />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
