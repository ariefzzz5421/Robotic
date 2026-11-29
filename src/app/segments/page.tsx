import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { BarList } from "@/components/BarList";
import { segments, totalSegmentMarket } from "@/data/robotics";
import { cn } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Segments — RoboIndex",
  description:
    "Robotics market size, growth and share by segment for 2025: industrial arms, collaborative robots, AMR and logistics, humanoid, surgical and medical, agricultural, and defense and inspection robots.",
};

export default function SegmentsPage() {
  const sorted = [...segments].sort((a, b) => b.marketSize - a.marketSize);

  return (
    <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
      <div className="min-w-0">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          Market segments
        </h2>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
          The tracked robotics market totals ${totalSegmentMarket.toFixed(1)}B in
          2025 across seven segments. Industrial arms remain the largest segment;
          humanoid robots are the smallest and the fastest growing, from a low
          base of pilot production.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="min-w-0">
            <CardTitle>Market size by segment, 2025</CardTitle>
            <CardDescription>USD billions, with share of the tracked total.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <BarList
            items={sorted.map((s) => ({
              label: s.name,
              value: s.marketSize,
              display: `$${s.marketSize.toFixed(1)}B`,
              sub: `${((s.marketSize / totalSegmentMarket) * 100).toFixed(1)}% of total`,
            }))}
          />
        </CardContent>
      </Card>

      <section
        aria-label="Segment cards"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {sorted.map((s) => {
          const positive = s.growth >= 0;
          const Icon = positive ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={s.name} className="flex min-w-0 flex-col p-4 sm:p-6">
              <div className="flex items-start justify-between gap-2">
                <h3 className="min-w-0 font-display text-base font-bold tracking-tight break-words text-ink">
                  {s.name}
                </h3>
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 font-mono text-sm tabular-nums",
                    positive ? "text-positive" : "text-negative",
                  )}
                >
                  <Icon size={16} strokeWidth={1.75} />
                  {positive ? "+" : ""}
                  {s.growth.toFixed(1)}%
                </span>
              </div>
              <p
                className="mt-3 min-w-0 truncate font-mono text-[clamp(1.35rem,5vw,1.5rem)] leading-tight font-semibold tracking-tight tabular-nums text-ink"
                title={`$${s.marketSize.toFixed(1)}B`}
              >
                ${s.marketSize.toFixed(1)}B
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums text-muted">
                {((s.marketSize / totalSegmentMarket) * 100).toFixed(1)}% of tracked
                market · growth vs 2024
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
