/**
 * A technology chip. Neutral by design — colour is reserved for the accent,
 * so a wall of tags never competes with the content around it.
 */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="inline-flex items-center rounded-sm border border-hairline bg-canvas px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-ink-muted">
      {children}
    </li>
  );
}

export function TagList({
  items,
  label,
}: {
  items: readonly string[];
  /** Accessible name for the list, e.g. "Technologies used in SlabFlexSystem". */
  label: string;
}) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  );
}
