"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDownRight, ArrowUpRight, Search } from "lucide-react";
import { manufacturers, type Manufacturer } from "@/data/robotics";
import { CompanyMark } from "./CompanyMark";
import { Select, type SelectOption } from "@/components/ui/select";
import { cn } from "@/components/ui/card";

type MetricKey = "indexScore" | "revenue" | "shipments" | "marketShare" | "growth";

const metricOptions: SelectOption[] = [
  { value: "indexScore", label: "Index score" },
  { value: "revenue", label: "Revenue" },
  { value: "shipments", label: "Shipments" },
  { value: "marketShare", label: "Market share" },
  { value: "growth", label: "Growth" },
];

function fmtInt(v: number) {
  return v.toLocaleString("en-US");
}

function GrowthCell({ value }: { value: number }) {
  const positive = value >= 0;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-mono tabular-nums",
        positive ? "text-positive" : "text-negative",
      )}
    >
      <Icon size={16} strokeWidth={1.75} />
      {positive ? "+" : ""}
      {value.toFixed(1)}%
    </span>
  );
}

/**
 * Full manufacturer ranking: search filter plus a metric Select that
 * re-sorts the table (five options, so a dropdown per the control
 * rule). Rows navigate to the manufacturer detail page.
 */
export function ManufacturersTable() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [metric, setMetric] = useState<MetricKey>("indexScore");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = manufacturers.filter((m: Manufacturer) =>
      q.length === 0
        ? true
        : m.name.toLowerCase().includes(q) ||
          m.shortName.toLowerCase().includes(q) ||
          m.country.toLowerCase().includes(q),
    );
    return [...filtered].sort((a, b) => b[metric] - a[metric]);
  }, [query, metric]);

  return (
    <div className="min-w-0">
      <div className="mb-4 flex min-w-0 flex-col flex-wrap gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label htmlFor="manufacturer-search" className="mb-2 block text-sm text-muted">
            Search manufacturers
          </label>
          <div className="relative min-w-0">
            <Search
              size={16}
              strokeWidth={1.75}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
            />
            <input
              id="manufacturer-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name or country"
              className="h-10 w-full rounded-lg border border-line bg-card pr-3 pl-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>
        </div>
        <Select
          label="Sort by"
          value={metric}
          onChange={(v) => setMetric(v as MetricKey)}
          options={metricOptions}
          className="w-full sm:w-52"
        />
      </div>

      <div className="w-full overflow-x-auto rounded-xl border border-line bg-card">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th scope="col" className="px-4 py-3 font-medium whitespace-nowrap">Rank</th>
              <th scope="col" className="px-4 py-3 font-medium whitespace-nowrap">Manufacturer</th>
              <th scope="col" className="px-4 py-3 font-medium whitespace-nowrap">Country</th>
              <th scope="col" className="px-4 py-3 text-right font-medium whitespace-nowrap">Revenue</th>
              <th scope="col" className="px-4 py-3 text-right font-medium whitespace-nowrap">Shipments</th>
              <th scope="col" className="px-4 py-3 text-right font-medium whitespace-nowrap">Share</th>
              <th scope="col" className="px-4 py-3 text-right font-medium whitespace-nowrap">Growth</th>
              <th scope="col" className="px-4 py-3 text-right font-medium whitespace-nowrap">Index score</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m, i) => (
              <tr
                key={m.slug}
                onClick={() => router.push(`/manufacturers/${m.slug}`)}
                className="cursor-pointer border-b border-line transition-colors duration-150 last:border-b-0 hover:bg-sage-soft"
              >
                <td className="px-4 py-3 font-mono tabular-nums whitespace-nowrap text-muted">
                  {String(i + 1).padStart(2, "0")}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="flex items-center gap-3">
                    <CompanyMark manufacturer={m} size={36} />
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-ink">{m.name}</span>
                      <span className="block truncate text-xs text-muted">
                        {m.primarySegments.slice(0, 2).join(" · ")}
                      </span>
                    </span>
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-muted">{m.country}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap text-ink">
                  ${m.revenue.toFixed(2)}B
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap text-ink">
                  {fmtInt(m.shipments)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap text-ink">
                  {m.marketShare.toFixed(1)}%
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <GrowthCell value={m.growth} />
                </td>
                <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums whitespace-nowrap text-ink">
                  {m.indexScore}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-muted">
                  No manufacturers match “{query}”. Try a different name or country.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted">
        Revenue is the robotics segment only, latest fiscal year, USD. Select a row
        to open the manufacturer detail page.
      </p>
    </div>
  );
}
