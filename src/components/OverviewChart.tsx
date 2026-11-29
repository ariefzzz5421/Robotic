"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { InteractiveChart, type ChartSeries } from "./InteractiveChart";
import {
  GLOBAL_YEARS,
  installationsSeries,
  marketSizeSeries,
} from "@/data/robotics";
import { cn } from "@/components/ui/card";

const RANGES = [
  { key: "3Y", years: 3 },
  { key: "5Y", years: 5 },
  { key: "7Y", years: 7 },
  { key: "ALL", years: GLOBAL_YEARS.length },
] as const;

type RangeKey = (typeof RANGES)[number]["key"];

/**
 * Main overview chart with an animated pill-tab time-frame control
 * (four options, so pills per the control rule — not a dropdown).
 */
export function OverviewChart() {
  const [range, setRange] = useState<RangeKey>("ALL");

  const { labels, series } = useMemo(() => {
    const count = RANGES.find((r) => r.key === range)?.years ?? GLOBAL_YEARS.length;
    const start = GLOBAL_YEARS.length - count;
    const years = GLOBAL_YEARS.slice(start);
    const chartSeries: ChartSeries[] = [
      {
        label: "Market size",
        color: "var(--color-accent)",
        values: marketSizeSeries.slice(start),
        format: (v) => `$${v.toFixed(1)}B`,
      },
      {
        label: "Installations",
        color: "var(--color-ink)",
        values: installationsSeries.slice(start),
        format: (v) => `${Math.round(v)}k`,
      },
    ];
    return { labels: years.map(String), series: chartSeries };
  }, [range]);

  return (
    <div className="min-w-0">
      <div
        role="tablist"
        aria-label="Chart time frame"
        className="mb-4 inline-flex flex-wrap gap-1 rounded-full border border-line bg-paper p-1"
      >
        {RANGES.map((r) => {
          const active = r.key === range;
          return (
            <button
              key={r.key}
              role="tab"
              aria-selected={active}
              onClick={() => setRange(r.key)}
              className={cn(
                "relative rounded-full px-3 py-1.5 font-mono text-xs tabular-nums transition-colors duration-200",
                active ? "text-white" : "text-muted hover:text-ink",
              )}
            >
              {active && (
                <motion.span
                  layoutId="overview-range-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 350, damping: 26 }}
                />
              )}
              <span className="relative z-10">{r.key}</span>
            </button>
          );
        })}
      </div>
      <InteractiveChart labels={labels} series={series} height={320} />
    </div>
  );
}
