/**
 * SELECTED WORK
 * ---------------------------------------------------------------------------
 * Every statement traces to a bullet on the résumé's LTM / L&T Construction
 * entry. Nothing is invented.
 *
 * Kept deliberately short: a recruiter scans for what was built and what it
 * was built with. The full detail lives in the downloadable résumé PDF.
 *
 * No proprietary source, internal architecture beyond what the résumé already
 * states publicly, or business-sensitive detail appears here.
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
  /**
   * Genuine capture of the candidate's own work, cropped from the supplied
   * screenshots. `alt` describes only what is visible — it never claims more.
   */
  image: string;
  alt: string;
}

export const projects: Project[] = [
  {
    id: "slabflexsystem",
    index: "01",
    system: "SlabFlexSystem",
    title: "Horizontal Formwork Automation",
    summary:
      "Automates slab formwork — plywood, secondary and primary beams, props, four-way heads and tripods — using a two-phase plan-then-place architecture with polygon ray-casting for boundary and drop-panel zone detection.",
    stack: ["C#", "Revit API", "Computational geometry", "Ray-casting"],
    image: "/media/plugin-formwork-ui.jpg",
    alt:
      "The plug-in’s Horizontal Formwork dialog inside Revit, showing structure type, load parameters and member selection.",
  },
  {
    id: "wall-column-flexsystem",
    index: "02",
    system: "WallFlexSystem · ColumnFlexSystem",
    title: "Vertical Formwork Automation",
    summary:
      "Automates vertical formwork across walls and columns, with WPF/WinForms panels inside Revit giving structural and formwork engineers direct control of the tools.",
    stack: ["C#", "Revit API", "WPF", "WinForms"],
    image: "/media/column-formwork-model.jpg",
    alt:
      "Column formwork modelled in Revit, with walers and push-pull props.",
  },
  {
    id: "performance-integration",
    index: "03",
    system: "Plug-in suite — cross-cutting",
    title: "Performance & BIM Data Integration",
    summary:
      "Replaced per-loop FilteredElementCollector rebuilds with pre-built HashSet lookups, parallelised external BIM data-service calls with Task.WhenAll under SemaphoreSlim, and integrated FastAPI REST for structured data exchange.",
    stack: ["C#", "Task.WhenAll", "SemaphoreSlim", "FastAPI"],
    image: "/media/revit-model-overview.jpg",
    alt:
      "Structural model with formwork elements placed across the building.",
  },
  {
    id: "deployment-migration",
    index: "04",
    system: "Installer & platform migration",
    title: "Enterprise Deployment & Multi-Version Support",
    summary:
      "NSIS installer with self-elevation and domain-restricted enterprise access, SharePoint/OneDrive auto-update checks, and migration from .NET Framework 4.8 to .NET 8 for Revit 2025/2026/2027 support.",
    stack: ["NSIS", ".NET 8", "SharePoint", "OneDrive"],
    image: "/media/slab-formwork-model.jpg",
    alt:
      "Slab formwork modelled across multiple floors, with props and beams.",
  },
];
