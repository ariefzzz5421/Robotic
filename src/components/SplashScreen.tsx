"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";

const STORAGE_KEY = "roboindex-splash-seen";

/**
 * Brief brand splash on the first visit of a session (~1s).
 * The seen flag lives in sessionStorage, so in-session navigation
 * never shows it again. Initial render is empty on both server and
 * client, which keeps hydration clean.
 */
export function SplashScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* storage unavailable — splash simply shows again next load */
      }
    }, 1050);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-paper"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 350, damping: 26 }}
          >
            <Logo size={72} />
          </motion.div>
          <motion.p
            className="font-display text-lg font-bold tracking-tight text-ink"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.2 }}
          >
            RoboIndex
          </motion.p>
          <motion.p
            className="font-mono text-xs tabular-nums text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.22, duration: 0.2 }}
          >
            Top Robotics Intelligence — 2025 edition
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
