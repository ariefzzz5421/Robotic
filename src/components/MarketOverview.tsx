"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate } from "animejs";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  cn,
} from "@/components/ui";
import {
  GLOBAL_YEARS,
  latestMarketSize,
  manufacturers,
  marketGrowthPct,
  marketSizeSeries,
} from "@/data/robotics";

/* ------------------------------------------------------------------ */
/* Market size area chart                                              */
/* ------------------------------------------------------------------ */

const AW = 640;
const AH = 196;
const APAD = { top: 20, right: 14, bottom: 24, left: 14 };

interface Pt {
  x: number;
  y: number;
  v: number;
}

/** Catmull-Rom → cubic Bézier smoothing for a hero sparkline feel. */
function smoothPath(points: Pt[]): string {
  if (points.length < 2) return "";
  let d = `M${points[0].x.toFixed(2)},${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)}`;
  }
  return d;
}

function MarketSizeChart() {
  const [hover, setHover] = useState<{ index: number; xPct: number } | null>(
    null,
  );
  const lineRef = useRef<SVGPathElement | null>(null);
  const areaRef = useRef<SVGPathElement | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const innerW = AW - APAD.left - APAD.right;
  const innerH = AH - APAD.top - APAD.bottom;

  const model = useMemo(() => {
    const n = marketSizeSeries.length;
    const rawMin = Math.min(...marketSizeSeries);
    const rawMax = Math.max(...marketSizeSeries);
    const span = rawMax - rawMin || 1;
    const min = rawMin - span * 0.18;
    const max = rawMax + span * 0.14;
    const x = (i: number) =>
      APAD.left + (n <= 1 ? innerW / 2 : (i / (n - 1)) * innerW);
    const y = (v: number) =>
      APAD.top + innerH - ((v - min) / (max - min)) * innerH;
    const points: Pt[] = marketSizeSeries.map((v, i) => ({
      x: x(i),
      y: y(v),
      v,
    }));
    const line = smoothPath(points);
    const base = APAD.top + innerH;
    const area =
      points.length > 0
        ? `${line} L${points[points.length - 1].x.toFixed(2)},${base.toFixed(2)} L${points[0].x.toFixed(2)},${base.toFixed(2)} Z`
        : "";
    return { points, line, area, x, base };
  }, [innerW, innerH]);

  const dataKey = useMemo(() => marketSizeSeries.join(","), []);

  /* animejs stroke-draw entrance, mirroring InteractiveChart. */
  useEffect(() => {
    const animations: Array<{ revert: () => void }> = [];
    const path = lineRef.current;
    if (path) {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      animations.push(
        animate(path, {
          strokeDashoffset: [length, 0],
          duration: 1000,
          ease: "outExpo",
        }),
      );
    }
    if (areaRef.current) {
      animations.push(
        animate(areaRef.current, {
          opacity: [0, 1],
          duration: 800,
          ease: "outQuad",
        }),
      );
    }
    return () => {
      animations.forEach((a) => a.revert());
    };
  }, [dataKey]);

  function handlePointer(event: React.PointerEvent<SVGRectElement>) {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((event.clientX - rect.left) / rect.width) * AW;
    const ratio = (px - APAD.left) / innerW;
    const index = Math.round(ratio * (marketSizeSeries.length - 1));
    const clamped = Math.max(
      0,
      Math.min(marketSizeSeries.length - 1, index),
    );
    setHover({ index: clamped, xPct: (model.x(clamped) / AW) * 100 });
  }

  const hoverIndex = hover?.index ?? null;
  const last = model.points[model.points.length - 1];
  const positive = marketGrowthPct >= 0;
  const DeltaIcon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="min-w-0 lg:col-span-3">
      <CardHeader>
        <div className="min-w-0">
          <CardTitle>Global market size</CardTitle>
          <CardDescription>
            Industrial robot market size, USD billions ·{" "}
            {GLOBAL_YEARS[0]}–{GLOBAL_YEARS[GLOBAL_YEARS.length - 1]}
          </CardDescription>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="font-mono text-xl font-semibold tracking-tight tabular-nums text-ink sm:text-2xl">
            ${latestMarketSize.toFixed(1)}B
          </span>
          <Badge tone={positive ? "positive" : "negative"}>
            <DeltaIcon size={16} strokeWidth={1.75} />
            {positive ? "+" : ""}
            {marketGrowthPct.toFixed(1)}% YoY
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div ref={wrapRef} className="relative min-w-0">
          <svg
            viewBox={`0 0 ${AW} ${AH}`}
            className="block w-full"
            style={{ height: "auto" }}
            role="img"
            aria-label={`Area chart of global industrial robot market size, ${GLOBAL_YEARS[0]} to ${GLOBAL_YEARS[GLOBAL_YEARS.length - 1]}, reaching $${latestMarketSize.toFixed(1)}B`}
          >
            <defs>
              <linearGradient
                id="market-overview-area-fill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  style={{ stopColor: "var(--color-accent)" }}
                  stopOpacity={0.28}
                />
                <stop
                  offset="100%"
                  style={{ stopColor: "var(--color-accent)" }}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            {/* Baseline */}
            <line
              x1={APAD.left}
              x2={AW - APAD.right}
              y1={model.base}
              y2={model.base}
              style={{ stroke: "var(--color-line)" }}
              strokeWidth="1"
            />

            {/* Area fill */}
            <path
              ref={areaRef}
              d={model.area}
              fill="url(#market-overview-area-fill)"
              stroke="none"
            />

            {/* Smooth line */}
            <path
              ref={lineRef}
              d={model.line}
              fill="none"
              style={{ stroke: "var(--color-accent)" }}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* First / last year labels */}
            <text
              x={APAD.left}
              y={AH - 6}
              textAnchor="start"
              fontSize="10"
              style={{ fill: "var(--color-muted)" }}
              fontFamily="var(--font-mono)"
            >
              {GLOBAL_YEARS[0]}
            </text>
            <text
              x={AW - APAD.right}
              y={AH - 6}
              textAnchor="end"
              fontSize="10"
              style={{ fill: "var(--color-muted)" }}
              fontFamily="var(--font-mono)"
            >
              {GLOBAL_YEARS[GLOBAL_YEARS.length - 1]}
            </text>

            {/* End point + value label (hidden while hovering elsewhere) */}
            {last && hoverIndex === null && (
              <g>
                <circle
                  cx={last.x}
                  cy={last.y}
                  r="4.5"
                  style={{
                    fill: "var(--color-card)",
                    stroke: "var(--color-accent)",
                  }}
                  strokeWidth="2.5"
                />
                <text
                  x={last.x}
                  y={last.y - 12}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight="600"
                  style={{ fill: "var(--color-accent)" }}
                  fontFamily="var(--font-mono)"
                >
                  ${last.v.toFixed(1)}B
                </text>
              </g>
            )}

            {/* Crosshair + active point */}
            {hoverIndex !== null && model.points[hoverIndex] && (
              <g>
                <line
                  x1={model.points[hoverIndex].x}
                  x2={model.points[hoverIndex].x}
                  y1={APAD.top}
                  y2={model.base}
                  style={{ stroke: "var(--color-ink)" }}
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
                <circle
                  cx={model.points[hoverIndex].x}
                  cy={model.points[hoverIndex].y}
                  r="4.5"
                  style={{
                    fill: "var(--color-card)",
                    stroke: "var(--color-accent)",
                  }}
                  strokeWidth="2.5"
                />
              </g>
            )}

            {/* Pointer capture */}
            <rect
              x={APAD.left}
              y={APAD.top}
              width={innerW}
              height={innerH}
              fill="transparent"
              onPointerMove={handlePointer}
              onPointerDown={handlePointer}
              onPointerLeave={() => setHover(null)}
              style={{ touchAction: "pan-y" }}
            />
          </svg>

          {/* Floating tooltip */}
          {hoverIndex !== null && model.points[hoverIndex] && (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg border border-line bg-card px-3 py-2 shadow-[0_8px_24px_rgba(28,35,33,0.10)]"
              style={{
                left: `${Math.max(12, Math.min(88, hover?.xPct ?? 0))}%`,
                top: `calc(${(model.points[hoverIndex].y / AH) * 100}% - 10px)`,
                transform: "translate(-50%, -100%)",
              }}
            >
              <p className="font-mono text-xs tabular-nums whitespace-nowrap text-muted">
                {GLOBAL_YEARS[hoverIndex]}
              </p>
              <p className="font-mono text-sm font-semibold tabular-nums whitespace-nowrap text-ink">
                ${model.points[hoverIndex].v.toFixed(1)}B
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Market share donut                                                  */
/* ------------------------------------------------------------------ */

const DONUT_COLORS = [
  "var(--color-accent)",
  "var(--color-ink)",
  "var(--color-sage)",
  "var(--color-muted)",
  "color-mix(in srgb, var(--color-sage) 45%, var(--color-paper))",
  "var(--color-line)",
];

const DC = 100; // donut centre (viewBox 200×200)
const DR_OUT = 86;
const DR_IN = 57;
const GAP_DEG = 1.4;

interface DonutSegment {
  name: string;
  share: number;
  color: string;
  path: string;
}

function polar(r: number, angleDeg: number): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: DC + r * Math.cos(rad), y: DC + r * Math.sin(rad) };
}

function slicePath(a0: number, a1: number): string {
  const large = a1 - a0 > 180 ? 1 : 0;
  const o0 = polar(DR_OUT, a0);
  const o1 = polar(DR_OUT, a1);
  const i1 = polar(DR_IN, a1);
  const i0 = polar(DR_IN, a0);
  const f = (n: number) => n.toFixed(2);
  return `M${f(o0.x)},${f(o0.y)} A${DR_OUT},${DR_OUT} 0 ${large} 1 ${f(o1.x)},${f(o1.y)} L${f(i1.x)},${f(i1.y)} A${DR_IN},${DR_IN} 0 ${large} 0 ${f(i0.x)},${f(i0.y)} Z`;
}

function MarketShareDonut() {
  const [active, setActive] = useState<number | null>(null);
  const groupRef = useRef<SVGGElement | null>(null);

  const segments = useMemo<DonutSegment[]>(() => {
    const sorted = [...manufacturers].sort(
      (a, b) => b.marketShare - a.marketShare,
    );
    const top = sorted
      .slice(0, 5)
      .map((m) => ({ name: m.shortName, share: m.marketShare }));
    const topSum = top.reduce((sum, s) => sum + s.share, 0);
    const raw = [...top, { name: "Others", share: 100 - topSum }];

    let cursor = 0;
    return raw.map((s, i) => {
      const span = (s.share / 100) * 360;
      const a0 = cursor + GAP_DEG;
      const a1 = cursor + span - GAP_DEG;
      cursor += span;
      return {
        name: s.name,
        share: s.share,
        color: DONUT_COLORS[i] ?? DONUT_COLORS[DONUT_COLORS.length - 1],
        path: slicePath(a0, a1),
      };
    });
  }, []);

  /* Entrance: fade + gentle scale of the whole ring (GPU-only). */
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const animation = animate(group, {
      opacity: [0, 1],
      scale: [0.92, 1],
      duration: 700,
      ease: "outQuad",
    });
    return () => {
      animation.revert();
    };
  }, []);

  const activeSegment = active !== null ? segments[active] : null;

  return (
    <Card className="min-w-0 lg:col-span-2">
      <CardHeader>
        <div className="min-w-0">
          <CardTitle>Market share, 2025</CardTitle>
          <CardDescription>
            Top five makers by tracked market share, and all others.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex min-w-0 flex-col items-center gap-5">
          {/* Donut + centre label */}
          <div className="relative w-[clamp(150px,44vw,190px)] shrink-0">
            <svg
              viewBox="0 0 200 200"
              className="block h-auto w-full"
              role="img"
              aria-label={`Donut chart of 2025 market share: ${segments
                .map((s) => `${s.name} ${s.share.toFixed(1)}%`)
                .join(", ")}`}
            >
              <g
                ref={groupRef}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              >
                {segments.map((s, i) => (
                  <path
                    key={s.name}
                    d={s.path}
                    style={{
                      fill: s.color,
                      opacity:
                        active === null || active === i ? 1 : 0.32,
                      transition: "opacity 200ms ease",
                      cursor: "pointer",
                    }}
                    onPointerEnter={() => setActive(i)}
                    onPointerLeave={() => setActive(null)}
                    onClick={() => setActive(i)}
                  />
                ))}
              </g>
            </svg>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="max-w-[64%] min-w-0 text-center">
                {activeSegment ? (
                  <>
                    <p className="truncate font-display text-sm font-bold tracking-tight text-ink">
                      {activeSegment.name}
                    </p>
                    <p className="font-mono text-xl font-semibold tabular-nums text-ink">
                      {activeSegment.share.toFixed(1)}%
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-mono text-xl font-semibold tabular-nums text-ink">
                      ${latestMarketSize.toFixed(1)}B
                    </p>
                    <p className="text-[11px] tracking-wide text-muted">
                      2025 market
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Legend */}
          <ul
            className="w-full min-w-0"
            onPointerLeave={() => setActive(null)}
          >
            {segments.map((s, i) => (
              <li key={s.name} className="min-w-0">
                <button
                  type="button"
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex w-full min-w-0 items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors duration-200",
                    active === i && "bg-sage-soft",
                  )}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="min-w-0 flex-1 truncate text-sm text-ink">
                    {s.name}
                  </span>
                  <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-ink">
                    {s.share.toFixed(1)}%
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Band                                                                */
/* ------------------------------------------------------------------ */

/**
 * Market overview band: market-size area chart + market-share donut.
 * Replaces the old index tape as the Overview page's opening block;
 * every figure is derived from the dataset in @/data/robotics.
 */
export function MarketOverview() {
  return (
    <section
      aria-label="Market overview"
      className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-5"
    >
      <MarketSizeChart />
      <MarketShareDonut />
    </section>
  );
}
