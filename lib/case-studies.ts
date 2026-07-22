/**
 * SELECTED WORK
 * ---------------------------------------------------------------------------
 * Every statement traces to a bullet on the résumé's LTM / L&T Construction
 * entry. Nothing is invented.
 *
 * Titles lead with the engineering capability — plug-in development, tooling,
 * performance, deployment — because that is what transfers between BIM roles.
 * The formwork domain appears where it explains what the tool actually does,
 * not as the headline.
 *
 * Kept short: a recruiter scans for what was built and what it was built with.
 * The full detail lives in the downloadable résumé PDF.
 * ---------------------------------------------------------------------------
 */

export interface Project {
  id: string;
  index: string;
  /** Plug-in or workstream name, as it appears on the résumé. */
  system: string;
  title: string;
  summary: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    id: "slabflexsystem",
    index: "01",
    system: "SlabFlexSystem",
    title: "Geometry-Driven Placement Automation",
    summary:
      "A Revit API plug-in that resolves the whole layout before placing anything: polygon ray-casting detects boundaries and drop-panel zones, and interval-based obstruction avoidance separates the two phases. Places plywood, beams, props, four-way heads and tripods.",
    stack: ["C#", "Revit API", "Computational geometry", "Ray-casting"],
  },
  {
    id: "wall-column-flexsystem",
    index: "02",
    system: "WallFlexSystem · ColumnFlexSystem",
    title: "Engineer-Facing Revit Tooling",
    summary:
      "Two Revit API plug-ins fronted by WPF/WinForms panels inside Revit, giving structural and formwork engineers direct control of the automation. Requirements gathered from the engineers who run the tools, and translated into production software.",
    stack: ["C#", "Revit API", "WPF", "WinForms"],
  },
  {
    id: "performance-integration",
    index: "03",
    system: "Plug-in suite — cross-cutting",
    title: "Performance Engineering & BIM Data Integration",
    summary:
      "Replaced per-loop FilteredElementCollector rebuilds with pre-built HashSet lookups, parallelised external BIM data-service calls with Task.WhenAll under SemaphoreSlim, and integrated FastAPI REST for structured data exchange between Revit and external systems.",
    stack: ["C#", "Task.WhenAll", "SemaphoreSlim", "FastAPI", "REST"],
  },
  {
    id: "deployment-migration",
    index: "04",
    system: "Installer & platform migration",
    title: "Enterprise Deployment & Multi-Version Support",
    summary:
      "NSIS installer with self-elevation and domain-restricted enterprise access, SharePoint/OneDrive auto-update checks, and migration from .NET Framework 4.8 to .NET 8 for Revit 2025/2026/2027 support.",
    stack: ["NSIS", ".NET 8", "SharePoint", "OneDrive"],
  },
];
