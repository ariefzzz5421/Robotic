import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { CompanyLogo } from "@/components/CompanyLogo";
import { HumanoidHero } from "@/components/HumanoidHero";
import {
  getHumanoid,
  humanoids,
  toPublicHumanoid,
  type Humanoid,
} from "@/data/humanoids";
import { cn } from "@/components/ui/card";

const typeTones: Record<Humanoid["companyType"], "accent" | "sage" | "neutral"> = {
  "Big Tech": "accent",
  Private: "sage",
  Public: "neutral",
};

export function generateStaticParams() {
  return humanoids.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const h = getHumanoid(slug);
  if (!h) return { title: "Humanoid not found — RoboIndex" };
  return {
    title: `${h.robotName} — ${h.company} · RoboIndex Humanoids`,
    description: `${h.robotName} by ${h.company} (${h.country}) on the RoboIndex humanoid ranking: status, specs, company profile and deployment notes for the 2025 edition.`,
  };
}

function financeCard(h: Humanoid): {
  label: string;
  value: string;
  sub: string | null;
  sourceName: string;
  sourceUrl: string;
} {
  switch (h.finance.kind) {
    case "valuation":
      return {
        label: "Last reported valuation",
        value: h.finance.label,
        sub:
          h.finance.year !== null
            ? `Reported ${h.finance.year}`
            : "No figure publicly disclosed",
        sourceName: h.finance.sourceName,
        sourceUrl: h.finance.sourceUrl,
      };
    case "listed":
      return {
        label: "Listed",
        value: h.finance.label,
        sub: "Publicly traded",
        sourceName: h.finance.sourceName,
        sourceUrl: h.finance.sourceUrl,
      };
    case "parent":
      return {
        label: "Parent company",
        value: h.finance.label,
        sub: "Subsidiary",
        sourceName: h.finance.sourceName,
        sourceUrl: h.finance.sourceUrl,
      };
  }
}

export default async function HumanoidDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const h = getHumanoid(slug);
  if (!h) notFound();

  const stats: { label: string; value: string; mono?: boolean }[] = [
    { label: "Status", value: h.status },
    { label: "Height", value: `${h.heightCm} cm`, mono: true },
    {
      label: "Weight",
      value: h.weightKg !== null ? `${h.weightKg} kg` : "Not published",
      mono: h.weightKg !== null,
    },
    { label: "Company type", value: h.companyType },
  ];

  const finance = financeCard(h);
  const prev = humanoids.find((x) => x.rank === h.rank - 1);
  const next = humanoids.find((x) => x.rank === h.rank + 1);

  return (
    <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
      <Link
        href="/humanoids"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted underline-offset-4 transition-colors duration-200 hover:text-ink"
      >
        <ArrowLeft size={16} strokeWidth={1.75} />
        All humanoids
      </Link>

      {/* Header */}
      <div className="flex min-w-0 flex-wrap items-start gap-4">
        <CompanyLogo
          slug={h.companyMarkSlug}
          name={h.company}
          companyType={h.companyType}
          size={56}
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl font-bold tracking-tight break-words text-ink sm:text-3xl">
            {h.robotName}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {h.company} · {h.hq} · Founded{" "}
            <span className="tabular-nums">{h.founded}</span>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Badge tone={typeTones[h.companyType]}>{h.companyType}</Badge>
          <Badge tone="accent">
            Rank #{h.rank} of {humanoids.length}
          </Badge>
        </div>
      </div>

      {/* Hero photo / fallback panel */}
      <HumanoidHero humanoid={toPublicHumanoid(h)} />

      {/* Stat grid */}
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0 bg-card px-4 py-4">
            <dt className="text-xs text-muted">{stat.label}</dt>
            <dd
              className={cn(
                "mt-1 text-sm font-medium break-words text-ink",
                stat.mono && "font-mono tabular-nums",
              )}
              title={stat.value}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Company finance + about */}
      <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="min-w-0 p-4 sm:p-6">
          <p className="min-w-0 text-sm text-muted">{finance.label}</p>
          <p
            className="mt-2 min-w-0 font-mono text-[clamp(1.35rem,5vw,1.875rem)] leading-tight font-semibold tracking-tight break-words tabular-nums text-ink"
            title={finance.value}
          >
            {finance.value}
          </p>
          {finance.sub && <p className="mt-1 text-xs text-muted">{finance.sub}</p>}
          <p className="mt-4 flex items-center gap-1.5 border-t border-line pt-4">
            <span className="text-[11px] font-semibold tracking-wider text-muted uppercase">
              Source
            </span>
            <a
              href={finance.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
            >
              {finance.sourceName}
              <ArrowUpRight size={12} strokeWidth={1.75} />
            </a>
          </p>
        </Card>

        <Card className="min-w-0 xl:col-span-2">
          <CardHeader>
            <div className="min-w-0">
              <CardTitle>About {h.robotName}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="max-w-[68ch] text-sm leading-relaxed text-muted sm:text-base">
              {h.about}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted italic">
              {h.note}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Prev / next by rank */}
      <nav
        aria-label="More humanoids"
        className="flex min-w-0 flex-wrap items-stretch justify-between gap-4"
      >
        {prev ? (
          <Link
            href={`/humanoids/${prev.slug}`}
            className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-line bg-card p-4 transition-colors duration-200 hover:border-ink/40 sm:max-w-xs"
          >
            <ArrowLeft
              size={18}
              strokeWidth={1.75}
              className="shrink-0 text-muted transition-colors group-hover:text-ink"
            />
            <span className="min-w-0">
              <span className="block text-xs text-muted">
                #{prev.rank} · Previous
              </span>
              <span className="block truncate font-display text-base font-bold tracking-tight text-ink">
                {prev.robotName}
              </span>
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block sm:max-w-xs sm:flex-1" />
        )}
        {next ? (
          <Link
            href={`/humanoids/${next.slug}`}
            className="group flex min-w-0 flex-1 items-center justify-end gap-3 rounded-xl border border-line bg-card p-4 text-right transition-colors duration-200 hover:border-ink/40 sm:max-w-xs"
          >
            <span className="min-w-0">
              <span className="block text-xs text-muted">
                #{next.rank} · Next
              </span>
              <span className="block truncate font-display text-base font-bold tracking-tight text-ink">
                {next.robotName}
              </span>
            </span>
            <ArrowRight
              size={18}
              strokeWidth={1.75}
              className="shrink-0 text-muted transition-colors group-hover:text-ink"
            />
          </Link>
        ) : (
          <span className="hidden sm:block sm:max-w-xs sm:flex-1" />
        )}
      </nav>
    </div>
  );
}
