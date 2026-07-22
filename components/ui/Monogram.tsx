import { profile } from "@/lib/content";

/**
 * Typographic identity mark used in place of a photograph.
 * A drawn rule and monospaced initials — a title block, not an avatar.
 */
export function Monogram({ size = "sm" }: { size?: "sm" | "lg" }) {
  const dimensions =
    size === "lg" ? "h-14 w-14 text-lg" : "h-9 w-9 text-[0.8125rem]";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-hairline-strong font-mono font-medium tracking-tight text-ink ${dimensions}`}
      aria-hidden="true"
    >
      {profile.initials}
    </span>
  );
}
