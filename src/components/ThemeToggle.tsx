"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * Dark/light theme switch (next-themes). Renders a same-size
 * placeholder until mounted so server and first client render agree
 * and there is no hydration mismatch or layout shift.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const buttonClass =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-muted transition-colors duration-200 hover:border-ink/40 hover:text-ink";

  if (!mounted) {
    return <span aria-hidden="true" className={buttonClass} />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      title="Toggle theme"
      className={buttonClass}
    >
      {isDark ? (
        <Sun size={20} strokeWidth={1.75} />
      ) : (
        <Moon size={20} strokeWidth={1.75} />
      )}
    </button>
  );
}
