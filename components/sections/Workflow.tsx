import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { workflowSteps, type WorkflowStep } from "@/lib/workflow";

/**
 * Step marker — a bordered mono badge pinned to the figure.
 * Carries the sequence visually, so the section reads as a pipeline rather
 * than a grid of photographs.
 */
function StepBadge({ step }: { step: string }) {
  return (
    <span className="absolute top-0 left-0 z-10 border-r border-b border-hairline bg-canvas px-2.5 py-1 font-mono text-[0.6875rem] font-medium tracking-wider text-accent">
      {step}
    </span>
  );
}

/**
 * Image panel.
 *
 * `object-contain` on a neutral field, never `cover`: these are tool captures
 * and model views where a crop removes the detail that makes them evidence.
 * It also means a replacement image at any aspect ratio drops straight in.
 */
function Panel({
  item,
  className,
  sizes,
  priority = false,
}: {
  item: WorkflowStep;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative w-full bg-surface-sunken ${className}`}>
      <StepBadge step={item.step} />
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain p-2"
      />
    </div>
  );
}

export function Workflow() {
  const [lead, ...stages] = workflowSteps;

  return (
    <Section
      id="workflow"
      index="02"
      eyebrow="Automation Workflow"
      title="Parameters in, coordinated model out."
      lede="The sequence the plug-ins run inside Revit, captured from the tools themselves."
      tone="surface"
    >
      {/* Stage 01 — the tool itself, given the room to be read.
          The caption sits in a horizontal bar rather than a column, which is
          what previously left a large empty void beside it. */}
      <Reveal>
        <figure className="overflow-hidden border border-hairline bg-surface-raised">
          <Panel
            item={lead}
            priority
            /* Close to the capture's own 2.5:1 ratio, so the contained image
               nearly fills the panel instead of floating in wide margins. */
            className="h-[clamp(200px,31vw,420px)]"
            sizes="(min-width: 1024px) 76vw, 100vw"
          />
          <figcaption className="flex flex-col gap-1 border-t border-hairline px-4 py-3 sm:flex-row sm:items-baseline sm:gap-5">
            <span className="label-mono shrink-0">
              <span className="text-accent">{lead.step}</span>
              <span className="mx-2 text-hairline-strong" aria-hidden="true">
                /
              </span>
              {lead.label}
            </span>
            <span className="text-sm leading-relaxed text-ink-muted">
              {lead.caption}
            </span>
          </figcaption>
        </figure>
      </Reveal>

      {/* Stages 02–05 — equal cards so labels and captions share a baseline. */}
      <ol className="mt-4 grid grid-cols-2 gap-4 lg:mt-5 lg:grid-cols-4 lg:gap-5">
        {stages.map((item, i) => (
          <li key={item.id}>
            <Reveal delay={(i % 4) * 0.04} className="h-full">
              <figure className="flex h-full flex-col overflow-hidden border border-hairline bg-surface-raised">
                <Panel
                  item={item}
                  className="aspect-[4/3]"
                  sizes="(min-width: 1024px) 23vw, 45vw"
                />
                <figcaption className="flex flex-1 flex-col border-t border-hairline px-4 py-3">
                  <span className="label-mono">{item.label}</span>
                  <span className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
