import type { ReactNode } from "react";

/**
 * The single horizontal measure used by every section on the page.
 * Centralised so the page grid never drifts between sections.
 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[76rem] px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}
