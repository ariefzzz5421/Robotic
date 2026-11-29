import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { CompanyMark } from "@/components/CompanyMark";
import { RevenueChart } from "@/components/RevenueChart";
import { BarList } from "@/components/BarList";
import { getManufacturer, manufacturers } from "@/data/robotics";
import { cn } from "@/components/ui/card";

export function generateStaticParams() {
  return manufacturers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const m = getManufacturer(slug);
  if (!m) return { title: "Manufacturer not found — RoboIndex" };
  return {
    title: `${m.name} — RoboIndex`,
    description: `${m.name} (${m.country}) on RoboIndex: robotics revenue, shipments, installed base, market share and index score for the 2025 edition.`,
  };
}

function fmtInt(v: number) {
  return v.toLocaleString("en-US");
}

function fmtCompact(v: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(v);
}

export default async function ManufacturerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const m = getManufacturer(slug);
  if (!m) notFound();

  const rank =
    [...manufacturers].sort((a, b) => b.indexScore - a.indexScore)
      .findIndex((x) => x.slug === m.slug) + 1;

  const facts = [
    { label: "Country", value: m.country },
    { label: "Headquarters", value: m.hqCity },
    { label: "Founded", value: String(m.founded) },
    { label: "Index rank", value: `${rank} of ${manufacturers.length}` },
  ];

  const kpis = [
    { label: "Robotics revenue", value: `$${m.revenue.toFixed(2)}B`, title: `$${m.revenue.toFixed(2)}B`, sub: "Latest fiscal year" },
    { label: "Shipments", value: `${fmtInt(m.shipments)} units`, title: `${fmtInt(m.shipments)} units`, sub: "Robots delivered per year" },
    { label: "Installed base", value: fmtCompact(m.installedBase), title: fmtInt(m.installedBase), sub: "Robots in operation" },
    { label: "Market share", value: `${m.marketShare.toFixed(1)}%`, title: `${m.marketShare.toFixed(1)}%`, sub: "Tracked industrial market" },
    { label: "R&D intensity", value: `${m.rdIntensity.toFixed(1)}%`, title: `${m.rdIntensity.toFixed(1)}%`, sub: "Of robotics revenue" },
    { label: "Robotics employees", value: fmtInt(m.employees), title: fmtInt(m.employees), sub: "Division headcount" },
  ];

  const positive = m.growth >= 0;
  const GrowthIcon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
      <Link
        href="/manufacturers"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted underline-offset-4 transition-colors duration-200 hover:text-ink"
      >
        <ArrowLeft size={16} strokeWidth={1.75} />
        Back to ranking
      </Link>

      {/* Header */}
      <div className="flex min-w-0 flex-wrap items-start gap-4">
        <CompanyMark manufacturer={m} size={56} />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl font-bold tracking-tight break-words text-ink sm:text-3xl">
            {m.name}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {m.primarySegments.join(" · ")}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Badge tone={positive ? "positive" : "negative"}>
            <GrowthIcon size={16} strokeWidth={1.75} />
            {positive ? "+" : ""}
            {m.growth.toFixed(1)}% growth
          </Badge>
          <Badge tone="accent">Index score {m.indexScore}</Badge>
        </div>
      </div>

      {/* Facts strip */}
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="min-w-0 bg-card px-4 py-4">
            <dt className="text-xs text-muted">{fact.label}</dt>
            <dd className="mt-1 truncate text-sm font-medium text-ink" title={fact.value}>
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* KPI grid */}
      <section
        aria-label={`${m.shortName} key figures`}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="p-4 sm:p-6">
            <p className="min-w-0 text-sm text-muted">{kpi.label}</p>
            <p
              className="mt-2 min-w-0 truncate font-mono text-[clamp(1.15rem,4.5vw,1.5rem)] leading-tight font-semibold tracking-tight tabular-nums text-ink"
              title={kpi.title}
            >
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-muted">{kpi.sub}</p>
          </Card>
        ))}
      </section>

      {/* Chart + segment mix */}
      <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader>
            <div className="min-w-0">
              <CardTitle>Robotics revenue, 2019–2025</CardTitle>
              <CardDescription>
                Robotics-segment revenue in USD billions, as reported and
                compiled for the 2025 edition.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <RevenueChart values={m.revenueSeries} />
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <div className="min-w-0">
              <CardTitle>Revenue by segment</CardTitle>
              <CardDescription>Estimated mix for the latest fiscal year.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <BarList
              color="var(--color-sage)"
              items={m.segmentMix.map((mix) => ({
                label: mix.segment,
                value: mix.pct,
                display: `${mix.pct}%`,
              }))}
            />
            <p className={cn("mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted")}>
              Segment mix is a RoboIndex estimate based on the
              manufacturer&apos;s reported segment disclosures.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
