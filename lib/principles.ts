/**
 * ENGINEERING PRINCIPLES
 * ---------------------------------------------------------------------------
 * Each principle is stated only where the résumé already evidences it, and
 * every entry carries that evidence verbatim alongside it. Nothing here is an
 * unsupported claim about how the candidate works — the record is shown next
 * to the statement so a reviewer can check it directly.
 * ---------------------------------------------------------------------------
 */

export interface Principle {
  id: string;
  title: string;
  /** The principle, stated plainly. */
  statement: string;
  /** The résumé line this rests on, quoted. */
  evidence: string;
}

export const principles: Principle[] = [
  {
    id: "maintainable",
    title: "Maintainable automation",
    statement:
      "Automation is written to be owned over time, not shipped once — a plug-in suite is a codebase to be maintained, not a script.",
    evidence:
      "Developed and maintain a suite of Revit API (C#) plug-ins across a 30,000+ line codebase.",
  },
  {
    id: "performance",
    title: "Performance-conscious development",
    statement:
      "Work is moved out of hot paths and parallelised where it is safe to do so, with concurrency deliberately bounded.",
    evidence:
      "Replaced per-loop FilteredElementCollector rebuilds with pre-built HashSet lookups, and parallelized external BIM data-service calls using Task.WhenAll with SemaphoreSlim-based concurrency.",
  },
  {
    id: "reliability",
    title: "Production reliability",
    statement:
      "Architecture is chosen to remove whole classes of failure rather than to handle them after the fact.",
    evidence:
      "Designed a two-phase plan-then-place architecture with interval-based structural obstruction avoidance, improving placement accuracy and eliminating fallback errors.",
  },
  {
    id: "user-focused",
    title: "User-focused engineering",
    statement:
      "Tools are built for the engineers who run them, with requirements gathered from those engineers first-hand.",
    evidence:
      "Built WPF/WinForms UI panels inside Revit that give structural and formwork engineers intuitive controls for the automation tools, driving adoption across engineering teams.",
  },
  {
    id: "standards",
    title: "Standards-aligned delivery",
    statement:
      "Automation output is expected to satisfy the standards the wider BIM process is held to.",
    evidence:
      "BIM ISO Standards & Compliance — aligning automation workflows and model outputs with ISO BIM standards.",
  },
  {
    id: "deployable",
    title: "Deployable by design",
    statement:
      "Software is not finished until it installs, updates and runs on the machines of the people who need it.",
    evidence:
      "Built and refined an NSIS-based installer with self-elevation, domain-restricted enterprise access, and SharePoint/OneDrive-based auto-update checks for streamlined firm-wide deployment.",
  },
];
