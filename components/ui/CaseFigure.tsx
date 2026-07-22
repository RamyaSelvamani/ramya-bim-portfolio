import Image from "next/image";
import { CaseDiagram } from "@/components/diagrams/CaseDiagrams";
import type { MediaSlot } from "@/lib/case-studies";

/**
 * A case-study figure, in one of three states:
 *
 *  - diagram  → original artwork, rendered immediately as HTML
 *  - asset    → the real screenshot or video, once `src` is set
 *  - pending  → a labelled placeholder frame stating what will go there
 *
 * The pending state is styled as a documentation void — hatched, with crop
 * marks — so it reads as a reserved figure rather than a broken image. Only a
 * genuine capture of the candidate's own work is ever placed in an asset slot.
 */
export function CaseFigure({ slot }: { slot: MediaSlot }) {
  const isDiagram = slot.kind === "diagram" && slot.diagram;

  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-sm border border-hairline bg-surface-sunken">
      {isDiagram ? (
        /* Diagrams size to their content — a fixed aspect box would either
           crop them or strand them in whitespace. */
        <div className="flex-1 p-5 lg:p-6">
          <CaseDiagram diagram={slot.diagram!} />
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full">
          {slot.src ? (
            renderAsset(slot)
          ) : (
            <>
              {/* Engineering "void" hatch — 45° hairlines, barely there. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, var(--hairline) 0 1px, transparent 1px 11px)",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                {/* Crop marks — the corner registration of a drawing sheet. */}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-hairline-strong"
                  aria-hidden="true"
                >
                  <path d="M1 7V1h6M15 1h6v6M21 15v6h-6M7 21H1v-6" />
                </svg>
                <span className="label-mono">{slot.label}</span>
              </div>
            </>
          )}
        </div>
      )}

      <figcaption className="border-t border-hairline bg-canvas px-4 py-3 font-mono text-[0.6875rem] leading-relaxed text-ink-subtle">
        {slot.caption}
      </figcaption>
    </figure>
  );
}

/** Real asset rendering — image or video, depending on the slot's kind. */
function renderAsset(slot: MediaSlot) {
  if (slot.kind === "video") {
    return (
      <video
        src={slot.src}
        controls
        muted
        playsInline
        preload="metadata"
        aria-label={slot.alt ?? slot.caption}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <Image
      src={slot.src as string}
      alt={slot.alt ?? slot.caption}
      fill
      sizes="(min-width: 1024px) 45vw, 100vw"
      className="object-cover object-top"
    />
  );
}
