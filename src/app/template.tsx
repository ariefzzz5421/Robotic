"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Per-route entrance transition (Fullstack UI Architect v3 §3):
 * every navigation fades/slides the new page in with a light blur.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="min-w-0"
      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
