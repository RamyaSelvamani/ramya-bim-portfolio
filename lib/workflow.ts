/**
 * AUTOMATION WORKFLOW
 * ---------------------------------------------------------------------------
 * The end-to-end sequence the plug-ins run, shown as captures from the tools
 * themselves: parameters in, model out.
 *
 * TO SWAP AN IMAGE
 *   1. Drop the new file in /public/media (JPEG or PNG, ~1200px wide is ample).
 *   2. Change `image` below to its path, and rewrite `alt` to describe what
 *      the new picture actually shows.
 * Nothing else needs touching — the layout adapts to any aspect ratio, because
 * images render with object-contain rather than being cropped to fit.
 *
 * `alt` must describe only what is visible. It is read aloud by screen readers
 * and indexed by search engines, so it is never a place for claims.
 * ---------------------------------------------------------------------------
 */

export interface WorkflowStep {
  id: string;
  /** Two-digit step number, rendered as a technical annotation. */
  step: string;
  /** Short label — the stage of the workflow. */
  label: string;
  /** One line on what the stage does. */
  caption: string;
  image: string;
  alt: string;
  /** The lead step is rendered large; the rest form a supporting grid. */
  feature?: boolean;
}

export const workflowSteps: WorkflowStep[] = [
  {
    id: "parameters",
    step: "01",
    label: "Parameters",
    caption:
      "Structural dimensions and load parameters are entered in the plug-in's Revit dialog before anything is placed.",
    image: "/media/plugin-ui-parameters.jpg",
    alt: "Revit plug-in dialog showing horizontal structure type, structural dimensions including thickness and floor-to-floor height, load parameters, and member selection for sheathing, secondary and primary members.",
    feature: true,
  },
  {
    id: "slab",
    step: "02",
    label: "Slab placement",
    caption: "Slab formwork placed across floors — deck, beams and props.",
    image: "/media/slab-formwork-model.jpg",
    alt: "Revit model section through several floors, showing slab formwork with decking, beams and vertical props between levels.",
  },
  {
    id: "column",
    step: "03",
    label: "Column placement",
    caption: "Column formwork with walers and push-pull props.",
    image: "/media/column-formwork-model.jpg",
    alt: "Revit model of a column wrapped in vertical formwork panels, held by horizontal walers and adjustable push-pull props.",
  },
  {
    id: "coordination",
    step: "04",
    label: "Model coordination",
    caption: "Placed formwork coordinated across the wider building model.",
    image: "/media/building-model-overview.jpg",
    alt: "Revit three-dimensional view of a building structure with formwork elements placed across walls and columns throughout the model.",
  },
  {
    id: "assembly",
    step: "05",
    label: "Completed assembly",
    caption: "The finished formwork assembly in the model.",
    image: "/media/assembly-final-model.jpg",
    alt: "Revit model of a completed rectangular formwork assembly, with panel sheathing, horizontal walers and bracing props on all faces.",
  },
];
