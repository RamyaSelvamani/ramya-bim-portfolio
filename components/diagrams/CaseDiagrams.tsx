import type { ReactNode } from "react";
import type { DiagramKey } from "@/lib/case-studies";

/**
 * ORIGINAL CASE-STUDY DIAGRAMS
 * ---------------------------------------------------------------------------
 * Built as semantic HTML rather than images: real text (so it is readable by
 * screen readers and searchable), responsive at any width, theme-aware, and
 * weightless. Nothing is sourced or fabricated.
 *
 * Each diagram visualises an approach the résumé already states in words — it
 * adds no new fact, metric or technology. These are explanatory diagrams, not
 * screenshots, and are never presented as captures of the candidate's model.
 * ---------------------------------------------------------------------------
 */

/* -------------------------------------------------------------------------- */
/* Shared primitives                                                           */
/* -------------------------------------------------------------------------- */

function Node({
  title,
  items,
  accent = false,
}: {
  title: string;
  items?: string[];
  accent?: boolean;
}) {
  return (
    <div
      className={`flex-1 rounded-sm border bg-canvas px-4 py-3.5 ${
        accent ? "border-accent" : "border-hairline"
      }`}
    >
      <p
        className={`text-[0.8125rem] font-semibold ${
          accent ? "text-accent" : "text-ink"
        }`}
      >
        {title}
      </p>
      {items ? (
        <ul className="mt-2 space-y-1">
          {items.map((item) => (
            <li
              key={item}
              className="font-mono text-[0.6875rem] leading-relaxed text-ink-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** Directional connector: points right on wide layouts, down when stacked. */
function Arrow() {
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center self-center text-hairline-strong"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        className="rotate-90 sm:rotate-0"
      >
        <path d="M2 8h11M9 4l4 4-4 4" />
      </svg>
    </div>
  );
}

function Flow({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-3">
      {children}
    </div>
  );
}

function PhaseLabel({ children }: { children: string }) {
  return <p className="label-mono mb-3 text-accent">{children}</p>;
}

/* -------------------------------------------------------------------------- */
/* 01 — Two-phase plan-then-place architecture (SlabFlexSystem)                */
/* -------------------------------------------------------------------------- */

function PlanThenPlace() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      <div>
        <PhaseLabel>Phase 01 — Plan</PhaseLabel>
        <div className="space-y-3">
          <Node
            title="Boundary detection"
            items={["polygon ray-casting", "drop-panel zones"]}
          />
          <Node
            title="Obstruction avoidance"
            items={["interval-based", "structural elements"]}
          />
          <Node title="Layout planned" items={["before any placement"]} accent />
        </div>
      </div>

      <div>
        <PhaseLabel>Phase 02 — Place</PhaseLabel>
        <div className="space-y-3">
          <Node
            title="Deck"
            items={["plywood", "face-hosted family placement"]}
          />
          <Node title="Beams" items={["secondary", "primary"]} />
          <Node
            title="Support"
            items={["props", "four-way heads", "tripods"]}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02 — Engineer-facing workflow (WallFlexSystem · ColumnFlexSystem)           */
/* -------------------------------------------------------------------------- */

function EngineerWorkflow() {
  return (
    <div className="space-y-5">
      <Flow>
        <Node
          title="Structural & formwork engineers"
          items={["domain requirements"]}
        />
        <Arrow />
        <Node
          title="Revit UI panel"
          items={["WPF / WinForms", "ribbon controls"]}
          accent
        />
        <Arrow />
        <Node
          title="Placement"
          items={["wall formwork", "column formwork"]}
        />
      </Flow>
      <p className="font-mono text-[0.6875rem] leading-relaxed text-ink-subtle">
        Requirements are gathered from the same engineers who run the tools.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03 — BIM data exchange and concurrency                                      */
/* -------------------------------------------------------------------------- */

function DataExchange() {
  return (
    <div className="space-y-5">
      <Flow>
        <Node
          title="Revit plug-in"
          items={["pre-built HashSet lookups", "no per-loop rebuilds"]}
        />
        <Arrow />
        <Node
          title="Concurrency"
          items={["Task.WhenAll", "SemaphoreSlim bound"]}
          accent
        />
        <Arrow />
        <Node
          title="External systems"
          items={["FastAPI REST", "structured BIM data"]}
        />
      </Flow>
      <p className="font-mono text-[0.6875rem] leading-relaxed text-ink-subtle">
        Model queries hoisted out of hot loops; outbound calls parallelised
        under a bounded limit.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04 — Deployment and multi-version support                                   */
/* -------------------------------------------------------------------------- */

function DeploymentPipeline() {
  return (
    <div className="space-y-5">
      <Flow>
        <Node title="Plug-in suite" items={[".NET 4.8 → .NET 8"]} />
        <Arrow />
        <Node
          title="NSIS installer"
          items={["self-elevation", "domain-restricted"]}
          accent
        />
        <Arrow />
        <Node
          title="Engineer machines"
          items={["firm-wide deployment"]}
        />
      </Flow>

      <div className="rounded-sm border border-hairline bg-canvas px-4 py-3.5">
        <p className="text-[0.8125rem] font-semibold text-ink">
          Auto-update check
        </p>
        <p className="mt-2 font-mono text-[0.6875rem] leading-relaxed text-ink-muted">
          SharePoint / OneDrive
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {["Revit 2025", "Revit 2026", "Revit 2027"].map((version) => (
          <span
            key={version}
            className="rounded-sm border border-hairline px-2.5 py-1 font-mono text-[0.6875rem] text-ink-muted"
          >
            {version}
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

const DIAGRAMS: Record<DiagramKey, () => ReactNode> = {
  "plan-then-place": PlanThenPlace,
  "engineer-workflow": EngineerWorkflow,
  "data-exchange": DataExchange,
  "deployment-pipeline": DeploymentPipeline,
};

export function CaseDiagram({ diagram }: { diagram: DiagramKey }) {
  const Component = DIAGRAMS[diagram];
  return <Component />;
}
