"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * The site's only entrance animation: an 8px rise and fade, once, on scroll.
 *
 * Deliberately restrained — an enterprise engineering product should feel
 * composed, not animated. When the OS requests reduced motion, children render
 * in their final state with no transform at all.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  /** Seconds. Used to stagger sibling blocks; keep under ~0.24s total. */
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      /* Hook for the scripting:none fallback in globals.css — without it the
         initial opacity:0 would leave the page blank when JS never runs. */
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
