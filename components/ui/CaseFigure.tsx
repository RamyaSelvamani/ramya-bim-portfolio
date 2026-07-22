import Image from "next/image";
import type { MediaSlot } from "@/lib/case-studies";

/**
 * A case-study figure.
 *
 * Renders the real asset once `src` is set on the slot, and until then an
 * elegant labelled frame that states what the figure will show. The frame is
 * deliberately styled as a documentation placeholder — a drawing-sheet void
 * with hatching — rather than a broken or "coming soon" image, so the page
 * reads as complete before any screenshots exist.
 */
export function CaseFigure({ slot }: { slot: MediaSlot }) {
  const hasAsset = Boolean(slot.src);

  return (
    <figure className="flex flex-col overflow-hidden rounded-sm border border-hairline bg-surface-sunken">
      <div className="relative aspect-[16/10] w-full">
        {hasAsset ? (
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
