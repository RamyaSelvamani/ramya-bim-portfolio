import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { workflowSteps, type WorkflowStep } from "@/lib/workflow";

/**
 * A figure from the automation workflow.
 *
 * `object-contain` on a neutral panel, never `cover`: these are tool captures
 * and model views where cropping would remove the detail that makes them
 * evidence. It also means any replacement image drops in at any aspect ratio
 * without redesigning the layout.
 */
function StepFigure({
  item,
  priority = false,
  aspect,
  sizes,
}: {
  item: WorkflowStep;
  priority?: boolean;
  aspect: string;
  sizes: string;
}) {
  return (
    <figure className="flex h-full flex-col overflow-hidden border border-hairline bg-surface-raised">
      <div className={`relative w-full bg-surface-sunken ${aspect}`}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain"
        />
      </div>
      <figcaption className="flex flex-1 flex-col border-t border-hairline p-4">
        <p className="label-mono">
          <span className="text-accent">{item.step}</span>
          <span className="mx-2 text-hairline-strong" aria-hidden="true">
            /
          </span>
          {item.label}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {item.caption}
        </p>
      </figcaption>
    </figure>
  );
}

export function Workflow() {
  const [lead, ...rest] = workflowSteps;

  return (
    <Section
      id="workflow"
      index="02"
      eyebrow="Automation Workflow"
      title="Parameters in, coordinated model out."
      lede="The sequence the plug-ins run inside Revit — captured from the tools themselves."
      tone="surface"
    >
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Lead step: the tool itself, given the most room. */}
        <Reveal className="lg:col-span-7">
          <StepFigure
            item={lead}
            priority
            aspect="aspect-[2/1]"
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </Reveal>

        {/* Remaining stages, in sequence. Two columns even on small screens —
            stacking four figures single-file doubles the scroll for no gain. */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:gap-5">
          {rest.map((item, i) => (
            <Reveal key={item.id} delay={(i % 2) * 0.05}>
              <StepFigure
                item={item}
                aspect="aspect-[3/2]"
                sizes="(min-width: 1024px) 22vw, 45vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
