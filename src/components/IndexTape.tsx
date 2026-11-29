import {
  EDITION,
  compositeIndex,
  latestInstallations,
  latestMarketSize,
  manufacturers,
} from "@/data/robotics";

interface TapeItem {
  label: string;
  value: string;
}

/**
 * Signature detail: the index tape — a telemetry strip of headline
 * figures in tabular mono, divided by hairlines, under the header.
 * All figures are derived from the dataset, never hard-coded twice.
 */
export function IndexTape() {
  const items: TapeItem[] = [
    { label: "Market size 2025", value: `$${latestMarketSize.toFixed(1)}B` },
    {
      label: "Installations 2025",
      value: `${latestInstallations.toLocaleString("en-US")}k units`,
    },
    { label: "RoboIndex composite", value: compositeIndex.toFixed(1) },
    { label: "Manufacturers tracked", value: `${manufacturers.length}` },
    { label: "Edition", value: EDITION },
  ];

  return (
    <div className="overflow-hidden border-b border-line bg-card">
      <dl className="flex min-w-0 flex-wrap items-stretch gap-x-0 overflow-x-auto px-4 sm:px-6 lg:px-8">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={`flex min-w-0 items-baseline gap-2 py-2 pr-4 ${
              i > 0 ? "border-l border-line pl-4" : ""
            }`}
          >
            <dt className="whitespace-nowrap text-xs text-muted">{item.label}</dt>
            <dd className="whitespace-nowrap font-mono text-sm font-semibold tabular-nums text-ink">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
