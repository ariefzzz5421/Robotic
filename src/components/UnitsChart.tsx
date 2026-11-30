"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate } from "animejs";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ArrowUpRight as SourceArrow } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Select,
  cn,
} from "@/components/ui";
import { CompanyMark } from "./CompanyMark";
import { CompanyLogo } from "./CompanyLogo";
import { getManufacturer } from "@/data/robotics";
import {
  UNIT_YEARS,
  getUnitYear,
  topManufacturer,
  unitSegments,
  unitSeries,
  unitSources,
  type UnitSegment,
  type UnitSegmentId,
} from "@/data/units";

/* ------------------------------------------------------------------ */
/* Geometry + scales                                                   */
/* ------------------------------------------------------------------ */

const W = 720;
const H = 360;
const PAD = { top: 36, right: 12, bottom: 30, left: 46 };

function fmtInt(v: number): string {
  return v.toLocaleString("en-US");
}

function fmtTick(v: number): string {
  if (v >= 1000) return `${Number((v / 1000).toFixed(1))}k`;
  return `${v}`;
}

function niceScale(max: number): { ceiling: number; ticks: number[] } {
  if (max <= 0) return { ceiling: 1, ticks: [0, 1] };
  const rawStep = max / 4;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  const step =
    (norm >= 5 ? 5 : norm >= 2.5 ? 2.5 : norm >= 1.5 ? 2 : norm >= 1 ? 1.5 : 1) *
    mag;
  const ceiling = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = 0; v <= ceiling + 1e-9; v += step) ticks.push(Math.round(v));
  return { ceiling, ticks };
}

/** Bar path with rounded top corners only. */
function barPath(x: number, y: number, w: number, h: number, r: number): string {
  const rr = Math.min(r, w / 2, h);
  const f = (n: number) => n.toFixed(2);
  return `M${f(x)},${f(y + h)} L${f(x)},${f(y + rr)} Q${f(x)},${f(y)} ${f(x + rr)},${f(y)} L${f(x + w - rr)},${f(y)} Q${f(x + w)},${f(y)} ${f(x + w)},${f(y + rr)} L${f(x + w)},${f(y + h)} Z`;
}

/* ------------------------------------------------------------------ */
/* Filter-pill brand marks                                             */
/* ------------------------------------------------------------------ */

function SegmentMark({ segment }: { segment: UnitSegment }) {
  const manufacturerSlug: Partial<Record<UnitSegmentId, string>> = {
    fanuc: "fanuc",
    yaskawa: "yaskawa-motoman",
    abb: "abb-robotics",
    kuka: "kuka",
  };
  const slug = manufacturerSlug[segment.id];
  if (slug) {
    const m = getManufacturer(slug);
    if (m) return <CompanyMark manufacturer={m} size={26} className="rounded-md" />;
  }
  if (segment.id === "unitree") {
    return (
      <CompanyLogo slug="unitree" name="Unitree Robotics" companyType="Public" size={26} className="rounded-md" />
    );
  }
  if (segment.id === "tesla-figure") {
    return (
      <CompanyLogo slug="tesla" name="Tesla / Figure AI" companyType="Public" size={26} className="rounded-md" />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="inline-block h-3.5 w-3.5 shrink-0 rounded-full"
      style={{ backgroundColor: segment.color }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Chart                                                               */
/* ------------------------------------------------------------------ */

const DEFAULT_YEAR = 2025;

export function UnitsChart() {
  const [activeYear, setActiveYear] = useState<number>(DEFAULT_YEAR);
  const [isolated, setIsolated] = useState<UnitSegmentId | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const plotRef = useRef<SVGGElement | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const base = PAD.top + innerH;

  const model = useMemo(() => {
    const maxValue = isolated
      ? Math.max(...unitSeries.map((row) => row.segments[isolated]))
      : Math.max(...unitSeries.map((row) => row.total));
    const scale = niceScale(maxValue);
    const band = innerW / unitSeries.length;
    const barWidth = Math.min(64, band * 0.58);
    const x = (i: number) => PAD.left + band * i + (band - barWidth) / 2;
    const center = (i: number) => PAD.left + band * (i + 0.5);
    const y = (v: number) => base - (v / scale.ceiling) * innerH;

    const bars = unitSeries.map((row, i) => {
      const visible = isolated ? [isolated] : unitSegments.map((s) => s.id);
      let cursor = 0;
      const parts = visible
        .map((id) => {
          const value = row.segments[id];
          const segment = unitSegments.find((s) => s.id === id) ?? unitSegments[0];
          const y0 = y(cursor + value);
          const y1 = y(cursor);
          cursor += value;
          return { segment, value, y: y0, height: Math.max(0, y1 - y0) };
        })
        .filter((p) => p.value > 0);
      const top = parts[parts.length - 1];
      return { row, x: x(i), center: center(i), parts, topY: top ? top.y : base };
    });

    return { scale, bars, barWidth };
  }, [isolated, innerW, innerH, base]);

  /* Entrance + filter-change settle animation (transform/opacity only). */
  useEffect(() => {
    const group = plotRef.current;
    if (!group) return;
    const animation = animate(group, {
      opacity: [0, 1],
      scale: [0.985, 1],
      duration: 550,
      ease: "outQuad",
    });
    return () => {
      animation.revert();
    };
  }, [isolated]);

  const activeRow = getUnitYear(activeYear) ?? unitSeries[unitSeries.length - 1];
  const activeIndex = unitSeries.findIndex((r) => r.year === activeRow.year);
  const prevRow = activeIndex > 0 ? unitSeries[activeIndex - 1] : undefined;

  const isolatedSegment = isolated
    ? (unitSegments.find((s) => s.id === isolated) ?? null)
    : null;

  const summaryValue = isolated
    ? activeRow.segments[isolated]
    : activeRow.total;
  const prevValue = prevRow
    ? isolated
      ? prevRow.segments[isolated as UnitSegmentId]
      : prevRow.total
    : null;
  const growth =
    prevValue !== null && prevValue > 0
      ? ((summaryValue - prevValue) / prevValue) * 100
      : null;
  const top = topManufacturer(activeRow);
  const activeShare = (summaryValue / activeRow.total) * 100;

  const hoverRow = hover !== null ? unitSeries[hover] : null;

  function yearFromPointer(event: React.PointerEvent<SVGRectElement>) {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((event.clientX - rect.left) / rect.width) * W;
    const band = innerW / unitSeries.length;
    const index = Math.floor((px - PAD.left) / band);
    const clamped = Math.max(0, Math.min(unitSeries.length - 1, index));
    return unitSeries[clamped];
  }

  function toggleIsolation(id: UnitSegmentId) {
    setIsolated((current) => (current === id ? null : id));
  }

  return (
    <Card className="min-w-0">
      <CardHeader>
        <div className="min-w-0">
          <CardTitle>Robot units by manufacturer</CardTitle>
          <CardDescription>
            Annual robot units by manufacturer contribution, 2020–2026.
            Humanoid makers ship in the thousands against an industrial
            market in the hundreds of thousands — isolate a pill below to
            read their series on its own scale.
          </CardDescription>
        </div>
        <Select
          aria-label="Active year"
          className="w-28 shrink-0"
          value={String(activeYear)}
          onChange={(value) => setActiveYear(Number(value))}
          options={UNIT_YEARS.map((year) => ({
            value: String(year),
            label: String(year),
          }))}
        />
      </CardHeader>

      <CardContent>
        <div ref={wrapRef} className="relative min-w-0">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block w-full"
            style={{ height: "auto" }}
            role="img"
            aria-label={`Stacked column chart of robot units by manufacturer, 2020 to 2026. In ${activeRow.year}, ${fmtInt(activeRow.total)} units in total; top manufacturer ${top.segment.label} with ${fmtInt(top.units)} units.`}
          >
            {/* Gridlines + y ticks */}
            {model.scale.ticks.map((tick) => (
              <g key={`tick-${tick}`}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={base - (tick / model.scale.ceiling) * innerH}
                  y2={base - (tick / model.scale.ceiling) * innerH}
                  style={{ stroke: "var(--color-line)" }}
                  strokeWidth="1"
                />
                <text
                  x={PAD.left - 8}
                  y={base - (tick / model.scale.ceiling) * innerH + 3}
                  textAnchor="end"
                  fontSize="10"
                  style={{ fill: "var(--color-muted)" }}
                  fontFamily="var(--font-mono)"
                >
                  {fmtTick(tick)}
                </text>
              </g>
            ))}

            {/* Bars */}
            <g ref={plotRef} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
              {model.bars.map((bar) => (
                <g key={bar.row.year}>
                  {bar.parts.map((part, pi) => {
                    const isTop = pi === bar.parts.length - 1;
                    return isTop ? (
                      <path
                        key={part.segment.id}
                        d={barPath(bar.x, part.y, model.barWidth, part.height, 4)}
                        style={{ fill: part.segment.color, stroke: "var(--color-card)" }}
                        strokeWidth="1"
                      />
                    ) : (
                      <rect
                        key={part.segment.id}
                        x={bar.x}
                        y={part.y}
                        width={model.barWidth}
                        height={part.height}
                        style={{ fill: part.segment.color, stroke: "var(--color-card)" }}
                        strokeWidth="1"
                      />
                    );
                  })}
                </g>
              ))}
            </g>

            {/* Active bar total callout */}
            {model.bars[activeIndex] && (
              <text
                x={Math.max(
                  PAD.left + 42,
                  Math.min(W - PAD.right - 42, model.bars[activeIndex].center),
                )}
                y={Math.max(14, model.bars[activeIndex].topY - 10)}
                textAnchor="middle"
                fontSize="15"
                fontWeight="700"
                style={{ fill: "var(--color-ink)" }}
                fontFamily="var(--font-mono)"
                className="tabular-nums"
              >
                {fmtInt(summaryValue)}
              </text>
            )}

            {/* Active year underline marker (layoutId-animated) */}
            {model.bars[activeIndex] && (
              <motion.rect
                layoutId="units-active-year"
                x={model.bars[activeIndex].x - 5}
                y={base + 7}
                width={model.barWidth + 10}
                height={3}
                rx={1.5}
                style={{ fill: "var(--color-accent)" }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}

            {/* Baseline */}
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={base}
              y2={base}
              style={{ stroke: "var(--color-line)" }}
              strokeWidth="1"
            />

            {/* X labels */}
            {model.bars.map((bar) => {
              const isActive = bar.row.year === activeRow.year;
              return (
                <text
                  key={`x-${bar.row.year}`}
                  x={bar.center}
                  y={base + 24}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight={isActive ? 700 : 400}
                  style={{ fill: isActive ? "var(--color-ink)" : "var(--color-muted)" }}
                  fontFamily="var(--font-mono)"
                >
                  {bar.row.year}
                </text>
              );
            })}

            {/* Pointer capture: tap locks the year, hover previews it */}
            <rect
              x={PAD.left}
              y={PAD.top - 10}
              width={innerW}
              height={innerH + 10}
              fill="transparent"
              onPointerMove={(event) => {
                const row = yearFromPointer(event);
                if (row) setHover(unitSeries.findIndex((r) => r.year === row.year));
              }}
              onPointerDown={(event) => {
                const row = yearFromPointer(event);
                if (row) setActiveYear(row.year);
              }}
              onPointerLeave={() => setHover(null)}
              style={{ touchAction: "pan-y", cursor: "pointer" }}
            />
          </svg>

          {/* Floating tooltip */}
          {hoverRow && (
            <div
              className="pointer-events-none absolute z-10 min-w-44 -translate-x-1/2 rounded-lg border border-line bg-card px-3 py-2 shadow-[0_8px_24px_rgba(28,35,33,0.10)]"
              style={{
                left: `${Math.max(16, Math.min(84, (model.bars[hover ?? 0]?.center ?? 0) / W * 100))}%`,
                top: `${((model.bars[hover ?? 0]?.topY ?? PAD.top) / H) * 100}%`,
                transform: "translate(-50%, -100%) translateY(-14px)",
              }}
            >
              <p className="mb-1 flex items-baseline justify-between gap-4 font-mono text-xs tabular-nums text-muted">
                <span>{hoverRow.year}</span>
                <span className="text-sm font-semibold text-ink">
                  {fmtInt(isolated ? hoverRow.segments[isolated] : hoverRow.total)}
                </span>
              </p>
              {(isolated
                ? unitSegments.filter((s) => s.id === isolated)
                : unitSegments
              ).map((segment) => {
                const value = hoverRow.segments[segment.id];
                if (value <= 0) return null;
                return (
                  <p
                    key={segment.id}
                    className="flex items-center justify-between gap-4 font-mono text-xs tabular-nums text-ink"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{ backgroundColor: segment.color }}
                      />
                      {segment.label}
                    </span>
                    <span className="font-medium">{fmtInt(value)}</span>
                  </p>
                );
              })}
            </div>
          )}
        </div>

        {/* Logo filter pills */}
        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Isolate a manufacturer">
          <button
            type="button"
            aria-pressed={isolated === null}
            onClick={() => setIsolated(null)}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full border px-3 text-sm transition-colors duration-200",
              isolated === null
                ? "border-accent bg-accent-soft font-medium text-ink"
                : "border-line bg-card text-muted hover:border-ink/40 hover:text-ink",
            )}
          >
            All
          </button>
          {unitSegments.map((segment) => {
            const isActive = isolated === segment.id;
            return (
              <button
                key={segment.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => toggleIsolation(segment.id)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full border py-1 pr-3 pl-1.5 text-sm transition-colors duration-200",
                  isActive
                    ? "border-accent bg-accent-soft font-medium text-ink"
                    : "border-line bg-card text-muted hover:border-ink/40 hover:text-ink",
                )}
              >
                <SegmentMark segment={segment} />
                {segment.label}
              </button>
            );
          })}
        </div>

        {/* Synchronized summary panel */}
        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-line pt-4 sm:grid-cols-3">
          <div className="min-w-0">
            <p className="text-xs text-muted">
              {isolatedSegment ? `${activeRow.year} · ${isolatedSegment.label}` : `${activeRow.year} total`}
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tracking-tight tabular-nums text-ink">
              {fmtInt(summaryValue)}
              <span className="ml-1.5 text-sm font-normal text-muted">units</span>
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted">Growth</p>
            {growth !== null ? (
              <p
                className={cn(
                  "mt-1 inline-flex items-center gap-1.5 font-mono text-xl font-semibold tracking-tight tabular-nums",
                  growth >= 0 ? "text-positive" : "text-negative",
                )}
              >
                {growth >= 0 ? (
                  <ArrowUpRight size={18} strokeWidth={1.75} />
                ) : (
                  <ArrowDownRight size={18} strokeWidth={1.75} />
                )}
                {growth >= 0 ? "+" : ""}
                {growth.toFixed(1)}%
                <span className="text-sm font-normal text-muted">
                  vs {prevRow?.year}
                </span>
              </p>
            ) : (
              <p className="mt-1 font-mono text-xl font-semibold tracking-tight tabular-nums text-ink">
                —
                <span className="ml-1.5 text-sm font-normal text-muted">
                  {prevRow ? "first units in series" : "first year in series"}
                </span>
              </p>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted">
              {isolatedSegment ? `Share of ${activeRow.year} total` : "Top manufacturer"}
            </p>
            {isolatedSegment ? (
              <>
                <p className="mt-1 font-mono text-xl font-semibold tracking-tight tabular-nums text-ink">
                  {activeShare.toFixed(1)}%
                </p>
                <p className="mt-0.5 truncate text-xs text-muted">
                  {fmtInt(summaryValue)} of {fmtInt(activeRow.total)} units
                </p>
              </>
            ) : (
              <>
                <p className="mt-1 truncate font-display text-xl font-bold tracking-tight text-ink">
                  {top.segment.label}
                </p>
                <p className="mt-0.5 font-mono text-xs tabular-nums text-muted">
                  {fmtInt(top.units)} units · {top.sharePct.toFixed(1)}%
                </p>
              </>
            )}
          </div>
        </div>

        {/* Source */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
          <span className="text-xs font-semibold tracking-wider text-muted uppercase">
            Source
          </span>
          {unitSources.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
            >
              {source.label}
              <SourceArrow size={12} strokeWidth={1.75} />
            </a>
          ))}
          <Link
            href="/methodology"
            className="text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
          >
            Methodology
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
