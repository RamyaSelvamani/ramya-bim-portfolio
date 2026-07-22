/**
 * Isometric line drawing of a slab formwork assembly — plywood deck over
 * secondary beams, over primary beams, carried on props.
 *
 * Original artwork, generated from geometry rather than sourced: it carries no
 * licensing obligation, stays sharp at any size, costs ~2 kB, inherits the
 * theme through `currentColor`, and depicts the exact system these plug-ins
 * automate. It is decorative — `aria-hidden`, with no information that is not
 * already stated in text.
 */

/** Axonometric projection: world (x, y, z) → screen (x, y). */
function iso(x: number, y: number, z: number): [number, number] {
  const COS30 = 0.866;
  return [(x - y) * COS30, (x + y) * 0.5 - z];
}

const p = (x: number, y: number, z: number) => iso(x, y, z).join(",");

/* Deck extents and layer heights, in arbitrary drawing units. */
const COLS = 5;
const ROWS = 4;
const MOD = 46; // grid module
const W = COLS * MOD;
const D = ROWS * MOD;
const Z_SECONDARY = -13;
const Z_PRIMARY = -26;
const PROP_FOOT = -96;

export function FormworkIsometric({ className = "" }: { className?: string }) {
  const deckLines: string[] = [];

  // Plywood deck: the panel grid, drawn as two families of lines.
  for (let i = 0; i <= COLS; i++) {
    const x = i * MOD;
    deckLines.push(`M${p(x, 0, 0)} L${p(x, D, 0)}`);
  }
  for (let j = 0; j <= ROWS; j++) {
    const y = j * MOD;
    deckLines.push(`M${p(0, y, 0)} L${p(W, y, 0)}`);
  }

  // Secondary beams span the short way, directly under the deck.
  const secondary: string[] = [];
  for (let j = 0; j <= ROWS; j++) {
    const y = j * MOD;
    secondary.push(`M${p(0, y, Z_SECONDARY)} L${p(W, y, Z_SECONDARY)}`);
  }

  // Primary beams run perpendicular, under the secondaries.
  const primary: string[] = [];
  for (let i = 0; i <= COLS; i++) {
    const x = i * MOD;
    primary.push(`M${p(x, 0, Z_PRIMARY)} L${p(x, D, Z_PRIMARY)}`);
  }

  // Props on alternate intersections, with a four-way head at the top.
  const props: string[] = [];
  const heads: string[] = [];
  for (let i = 0; i <= COLS; i += 2) {
    for (let j = 0; j <= ROWS; j += 2) {
      const x = i * MOD;
      const y = j * MOD;
      props.push(`M${p(x, y, Z_PRIMARY)} L${p(x, y, PROP_FOOT)}`);
      // Four-way head: short arms in both plan directions.
      const arm = 9;
      heads.push(
        `M${p(x - arm, y, Z_PRIMARY)} L${p(x + arm, y, Z_PRIMARY)}`,
        `M${p(x, y - arm, Z_PRIMARY)} L${p(x, y + arm, Z_PRIMARY)}`,
      );
    }
  }

  return (
    <svg
      /* Fitted to the projected geometry: x spans −167…207 (deck corners plus
         head arms), y spans 0…280 (deck top to prop feet). A looser box left
         dead margin and clipped the lowest prop. */
      viewBox="-180 -12 396 306"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      {/* Props recede furthest, so they carry the lightest weight. */}
      <g strokeWidth="1" opacity="0.4">
        {props.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g strokeWidth="1" opacity="0.55">
        {heads.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g strokeWidth="1" opacity="0.5">
        {primary.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g strokeWidth="1" opacity="0.7">
        {secondary.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {/* The deck reads strongest — it is the surface nearest the viewer. */}
      <g strokeWidth="1" opacity="0.95">
        {deckLines.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
