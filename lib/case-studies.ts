/**
 * ENGINEERING CASE STUDIES
 * ---------------------------------------------------------------------------
 * Every technical statement below traces to a bullet on the résumé's LTM /
 * L&T Construction entry. Nothing is invented.
 *
 * `problem` and `challenge` are the only narrative framing: they restate the
 * conditions the résumé's own bullets imply (manual modeling effort that the
 * tools "cut"; the fallback errors the architecture "eliminated"). They add no
 * new facts, metrics or technologies.
 *
 * No proprietary source, internal architecture beyond what the résumé already
 * states publicly, or business-sensitive detail appears here.
 * ---------------------------------------------------------------------------
 */

/** Built-in diagrams, drawn as HTML in components/diagrams/CaseDiagrams.tsx. */
export type DiagramKey =
  | "plan-then-place"
  | "engineer-workflow"
  | "data-exchange"
  | "deployment-pipeline";

/**
 * A figure slot.
 *
 * `diagram` slots render original artwork immediately — they need no asset.
 * `image` and `video` slots show a labelled placeholder frame until `src` is
 * set, because only a genuine capture of the candidate's own work belongs
 * there. The layout is complete either way.
 */
export interface MediaSlot {
  id: string;
  kind: "image" | "diagram" | "video";
  /** Short label shown inside an empty frame. */
  label: string;
  /** Caption shown beneath the frame in every state. */
  caption: string;
  /** Set for `kind: "diagram"` — renders original artwork, no asset needed. */
  diagram?: DiagramKey;
  /** Set once the real asset is placed in /public/media — never before. */
  src?: string;
  /** Required whenever `src` is set. */
  alt?: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  system: string;
  context: string;
  problem: string;
  challenge: string;
  solution: string;
  approach: string[];
  stack: string[];
  deliverable: string;
  media: MediaSlot[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "slabflexsystem",
    index: "01",
    title: "Horizontal Formwork Automation",
    system: "SlabFlexSystem",
    context: "LTM · Client: L&T Construction",
    problem:
      "Horizontal formwork for slabs — plywood, secondary and primary beams, props, four-way heads and tripods — is placed by hand in the model. The plug-in suite was built to cut that manual modeling effort.",
    challenge:
      "Placement has to follow real slab geometry: boundaries and drop-panel zones must be detected, and structural obstructions avoided. Processing the main slab alongside drop panels was producing fallback errors.",
    solution:
      "A two-phase plan-then-place architecture. The layout is planned before anything is placed, with interval-based structural obstruction avoidance separating main slab from drop panel processing.",
    approach: [
      "Engineered automated placement algorithms for plywood, secondary/primary beams, props, four-way heads and tripods.",
      "Drove placement against live model geometry using face-hosted family placement and FilteredElementCollector queries.",
      "Applied polygon ray-casting to detect slab boundaries and drop-panel zones.",
      "Separated planning from placement, with interval-based structural obstruction avoidance between the two phases.",
    ],
    stack: ["C#", "Revit API", "Computational geometry", "Ray-casting", ".NET"],
    deliverable:
      "SlabFlexSystem — a production Revit API plug-in, developed and maintained as part of the suite. The architecture improved placement accuracy and eliminated fallback errors between main slab and drop panel processing.",
    media: [
      {
        id: "slab-architecture",
        kind: "diagram",
        diagram: "plan-then-place",
        label: "Architecture diagram",
        caption:
          "The two-phase plan-then-place architecture: the full layout is resolved before any family is placed.",
      },
      {
        id: "slab-model",
        kind: "image",
        label: "Revit model view",
        caption: "Slab formwork placed by SlabFlexSystem — before and after.",
      },
      {
        id: "slab-demo",
        kind: "video",
        label: "Demo video",
        caption: "An automated placement run across a slab with drop panels.",
      },
    ],
  },
  {
    id: "wall-column-flexsystem",
    index: "02",
    title: "Vertical Formwork Automation",
    system: "WallFlexSystem · ColumnFlexSystem",
    context: "LTM · Client: L&T Construction",
    problem:
      "Vertical formwork across walls and columns carries the same manual modeling effort as slabs, and the automation is operated inside Revit by structural and formwork engineers rather than by developers.",
    challenge:
      "The tools had to expose their controls in a form engineers could use directly, with domain requirements gathered from the structural and formwork teams who would run them.",
    solution:
      "Two Revit API plug-ins covering vertical formwork workflows, fronted by WPF/WinForms panels inside Revit that expose the automation controls to engineers.",
    approach: [
      "Developed and maintain the plug-ins automating vertical formwork workflows across walls and columns.",
      "Built WPF/WinForms UI panels inside Revit giving structural and formwork engineers intuitive controls for the automation tools.",
      "Collaborate directly with structural and formwork engineers to gather domain requirements and translate them into production-grade automation software.",
    ],
    stack: ["C#", "Revit API", "WPF", "WinForms", ".NET"],
    deliverable:
      "WallFlexSystem and ColumnFlexSystem, part of a plug-in suite spanning a 30,000+ line codebase. The engineer-facing panels drove adoption of the automation tools across engineering teams.",
    media: [
      {
        id: "vertical-workflow",
        kind: "diagram",
        diagram: "engineer-workflow",
        label: "Workflow diagram",
        caption:
          "How the automation reaches the engineers who run it, and how their requirements reach the tools.",
      },
      {
        id: "ribbon-ui",
        kind: "image",
        label: "Plug-in ribbon UI",
        caption: "The suite's ribbon panel inside Revit.",
      },
      {
        id: "wpf-dialog",
        kind: "image",
        label: "WPF dialog",
        caption: "Engineer-facing controls for the automation tools.",
      },
    ],
  },
  {
    id: "performance-integration",
    index: "03",
    title: "Performance & BIM Data Integration",
    system: "Plug-in suite — cross-cutting",
    context: "LTM · Client: L&T Construction",
    problem:
      "FilteredElementCollector queries were being rebuilt inside per-iteration loops, and calls out to external BIM data services ran one after another.",
    challenge:
      "Improve performance across the plug-in suite while opening the plug-ins up to structured data exchange with systems outside Revit.",
    solution:
      "Model queries were hoisted out of the loops into pre-built lookups, external calls were parallelised under a bounded concurrency limit, and REST APIs were integrated for BIM data exchange.",
    approach: [
      "Replaced per-loop FilteredElementCollector rebuilds with pre-built HashSet lookups.",
      "Parallelised external BIM data-service calls using Task.WhenAll with SemaphoreSlim-based concurrency.",
      "Explored and integrated FastAPI-based REST APIs for structured BIM data exchange between Revit plug-ins and external systems.",
    ],
    stack: ["C#", "Task.WhenAll", "SemaphoreSlim", "FastAPI", "REST APIs"],
    deliverable:
      "Improved plug-in performance across the suite, and structured BIM data exchange between the Revit plug-ins and external systems.",
    media: [
      {
        id: "integration-architecture",
        kind: "diagram",
        diagram: "data-exchange",
        label: "Architecture diagram",
        caption:
          "Revit plug-ins exchanging structured BIM data with external systems, under bounded concurrency.",
      },
    ],
  },
  {
    id: "deployment-migration",
    index: "04",
    title: "Enterprise Deployment & Multi-Version Support",
    system: "Installer & platform migration",
    context: "LTM · Client: L&T Construction",
    problem:
      "The plug-in suite has to reach engineers across the firm, stay current on their machines, and remain compatible as Revit moves through successive versions.",
    challenge:
      "Installation requires elevated permissions and must be restricted to the enterprise domain, and updates need to reach machines without manual reinstallation.",
    solution:
      "An NSIS-based installer handling self-elevation and domain-restricted enterprise access, with SharePoint/OneDrive-based update checks. In parallel, the suite is being migrated from .NET Framework 4.8 to .NET 8.",
    approach: [
      "Built and refined an NSIS-based installer with self-elevation and domain-restricted enterprise access.",
      "Implemented SharePoint/OneDrive-based auto-update checks for streamlined firm-wide deployment.",
      "Leading migration of the plug-in suite from .NET Framework 4.8 to .NET 8.",
    ],
    stack: ["NSIS", ".NET 8", ".NET Framework 4.8", "SharePoint", "OneDrive"],
    deliverable:
      "Streamlined firm-wide deployment of the plug-in suite, with the migration supporting Revit 2025 / 2026 / 2027 compatibility.",
    media: [
      {
        id: "deployment-flow",
        kind: "diagram",
        diagram: "deployment-pipeline",
        label: "Deployment diagram",
        caption:
          "From the plug-in suite to engineers' machines, and the versions the migration targets.",
      },
      {
        id: "installer-ui",
        kind: "image",
        label: "Installer",
        caption:
          "NSIS installer with self-elevation and domain-restricted access.",
      },
    ],
  },
];
