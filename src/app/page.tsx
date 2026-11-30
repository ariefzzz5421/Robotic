import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { CountUp } from "@/components/CountUp";
import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/data/articles";
import { MarketOverview } from "@/components/MarketOverview";
import { OverviewChart } from "@/components/OverviewChart";
import { UnitsChart } from "@/components/UnitsChart";
import { CompanyMark } from "@/components/CompanyMark";
import { BarList } from "@/components/BarList";
import {
  averageGrowth,
  compositeIndex,
  indexNotes,
  installationsGrowthPct,
  latestInstallations,
  latestMarketSize,
  manufacturers,
  marketGrowthPct,
  segments,
  totalSegmentMarket,
} from "@/data/robotics";
import { cn } from "@/components/ui/card";

function DeltaChip({ value }: { value: number }) {
  const positive = value >= 0;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  return (
    <Badge tone={positive ? "positive" : "negative"}>
      <Icon size={16} strokeWidth={1.75} />
      {positive ? "+" : ""}
      {value.toFixed(1)}%
    </Badge>
  );
}

interface Kpi {
  label: string;
  note: string;
  /** Full formatted value, shown as a tooltip if the figure truncates. */
  title: string;
  children: React.ReactNode;
  chip: React.ReactNode;
}

export default function OverviewPage() {
  const topFive = [...manufacturers]
    .sort((a, b) => b.indexScore - a.indexScore)
    .slice(0, 5);
  const noteSlugs = new Set(indexNotes.map((note) => note.slug));
  const analysisArticles = articles.filter((a) => !noteSlugs.has(a.slug));

  const kpis: Kpi[] = [
    {
      label: "Industrial robot market, 2025",
      note: "Global market size, all manufacturers",
      title: `$${latestMarketSize.toFixed(1)}B`,
      children: (
        <CountUp value={latestMarketSize} decimals={1} prefix="$" suffix="B" />
      ),
      chip: <DeltaChip value={marketGrowthPct} />,
    },
    {
      label: "Annual installations, 2025",
      note: "New industrial robots installed worldwide",
      title: `${latestInstallations.toLocaleString("en-US")}k units`,
      children: (
        <CountUp value={latestInstallations} suffix="k units" />
      ),
      chip: <DeltaChip value={installationsGrowthPct} />,
    },
    {
      label: "Average manufacturer growth",
      note: "Mean revenue growth across the 12 tracked makers",
      title: `${averageGrowth.toFixed(1)}%`,
      children: <CountUp value={averageGrowth} decimals={1} suffix="%" />,
      chip: <Badge tone="neutral">12 makers</Badge>,
    },
    {
      label: "RoboIndex composite",
      note: "Mean composite score, 0–100 scale",
      title: compositeIndex.toFixed(1),
      children: <CountUp value={compositeIndex} decimals={1} />,
      chip: <Badge tone="sage">2025 edition</Badge>,
    },
  ];

  return (
    <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
      {/* Market overview: area chart + share donut */}
      <MarketOverview />

      {/* Units by manufacturer — master-detail stacked columns */}
      <section aria-label="Robot units by manufacturer" className="min-w-0">
        <UnitsChart />
      </section>

      {/* KPI row */}
      <section aria-label="Headline figures">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="p-4 sm:p-6">
              <div className="flex items-start justify-between gap-2">
                <p className="min-w-0 text-sm text-muted">{kpi.label}</p>
                {kpi.chip}
              </div>
              <p
                className="mt-3 min-w-0 truncate font-mono text-[clamp(1.35rem,5vw,1.875rem)] leading-tight font-semibold tracking-tight tabular-nums text-ink"
                title={kpi.title}
              >
                {kpi.children}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{kpi.note}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Main chart + right column */}
      <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader>
            <div className="min-w-0">
              <CardTitle>Market size and installations</CardTitle>
              <CardDescription>
                Industrial robot market size (USD) against annual installations
                (thousands of units), 2015–2025.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <OverviewChart />
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <div className="min-w-0">
              <CardTitle>Top 5 by index score</CardTitle>
              <CardDescription>RoboIndex composite, 2025 edition.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col">
              {topFive.map((m, i) => (
                <li key={m.slug} className={cn(i > 0 && "border-t border-line")}>
                  <Link
                    href={`/manufacturers/${m.slug}`}
                    className="group flex items-center gap-3 py-3"
                  >
                    <span className="w-6 shrink-0 font-mono text-sm tabular-nums text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <CompanyMark manufacturer={m} size={36} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink group-hover:underline group-hover:underline-offset-4">
                        {m.shortName}
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {m.country} · ${m.revenue.toFixed(2)}B revenue
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-ink">
                      {m.indexScore}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/manufacturers"
              className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent-hover underline-offset-4 hover:underline"
            >
              Full ranking
              <ArrowRight size={16} strokeWidth={1.75} />
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Analysis — article previews; full text on /articles/[slug] */}
      <section id="analysis" aria-label="Analysis" className="min-w-0 scroll-mt-24">
        <div className="mb-4 min-w-0">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
            Analysis
          </h3>
          <p className="mt-1 text-sm text-muted">
            What the edition&apos;s numbers mean, article by article.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {analysisArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* Segment share + index notes */}
      <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <div className="min-w-0">
              <CardTitle>Market by segment, 2025</CardTitle>
              <CardDescription>
                Share of the ${totalSegmentMarket.toFixed(1)}B tracked robotics
                market across all segments.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <BarList
              items={[...segments]
                .sort((a, b) => b.marketSize - a.marketSize)
                .map((s) => ({
                  label: s.name,
                  value: s.marketSize,
                  display: `$${s.marketSize.toFixed(1)}B`,
                  sub: `${((s.marketSize / totalSegmentMarket) * 100).toFixed(1)}%`,
                }))}
            />
            <Link
              href="/segments"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-hover underline-offset-4 hover:underline"
            >
              Segment detail
              <ArrowRight size={16} strokeWidth={1.75} />
            </Link>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <div className="min-w-0">
              <CardTitle>Index notes</CardTitle>
              <CardDescription>
                Changes and observations recorded for this edition.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col">
              {indexNotes.map((note, i) => (
                <li
                  key={note.slug}
                  className={cn(i > 0 && "border-t border-line")}
                >
                  <Link
                    href={`/articles/${note.slug}`}
                    className="group -mx-2 flex items-start justify-between gap-3 rounded-lg px-2 py-4 transition-colors duration-200 hover:bg-sage-soft"
                  >
                    <span className="min-w-0">
                      <span className="block font-mono text-xs tabular-nums text-muted">
                        {note.date}
                      </span>
                      <span className="mt-1 block font-display text-sm font-bold tracking-tight text-ink">
                        {note.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block max-w-[68ch] text-sm leading-relaxed text-muted">
                        {note.body}
                      </span>
                    </span>
                    <ArrowRight
                      size={18}
                      strokeWidth={1.75}
                      className="mt-1 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
