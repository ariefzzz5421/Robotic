"use client";

import { useMemo } from "react";
import { InteractiveChart, type ChartSeries } from "./InteractiveChart";
import { REVENUE_YEARS } from "@/data/robotics";

interface RevenueChartProps {
  values: number[];
}

/**
 * Client wrapper for a manufacturer's revenue chart. The series —
 * including its formatter function — is built here, on the client,
 * because functions cannot cross the server/client boundary.
 */
export function RevenueChart({ values }: RevenueChartProps) {
  const series = useMemo<ChartSeries[]>(
    () => [
      {
        label: "Robotics revenue",
        color: "var(--color-accent)",
        values,
        format: (v) => `$${v.toFixed(2)}B`,
      },
    ],
    [values],
  );

  return (
    <InteractiveChart
      labels={REVENUE_YEARS.map(String)}
      series={series}
      height={300}
    />
  );
}
