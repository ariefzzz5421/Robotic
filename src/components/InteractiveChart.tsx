"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate } from "animejs";

export interface ChartSeries {
  label: string;
  color: string;
  values: number[];
  format: (value: number) => string;
}

interface InteractiveChartProps {
  labels: string[];
  series: ChartSeries[];
  height?: number;
  /** When true, the first series fills the area under its line. */
  area?: boolean;
}

const W = 720;
const PAD = { top: 16, right: 48, bottom: 28, left: 48 };
const TICKS = 4;

interface HoverState {
  index: number;
  xPct: number;
}

/**
 * Custom SVG line chart: hover/touch crosshair, active points and a
 * floating tooltip. Each series is scaled on its own axis so two
 * unlike units (USD billions vs thousands of units) can share a plot.
 * Entrance stroke-draw is handled by animejs; all data is static and
 * derived with useMemo — nothing is randomised at render time.
 */
export function InteractiveChart({
  labels,
  series,
  height = 320,
  area = true,
}: InteractiveChartProps) {
  const [hover, setHover] = useState<HoverState | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const areaRef = useRef<SVGPathElement | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const innerW = W - PAD.left - PAD.right;
  const innerH = height - PAD.top - PAD.bottom;

  const model = useMemo(() => {
    const n = labels.length;
    const x = (i: number) => PAD.left + (n <= 1 ? innerW / 2 : (i / (n - 1)) * innerW);

    const scaled = series.map((s) => {
      const rawMin = Math.min(...s.values);
      const rawMax = Math.max(...s.values);
      const span = rawMax - rawMin || 1;
      const min = rawMin - span * 0.12;
      const max = rawMax + span * 0.12;
      const y = (v: number) =>
        PAD.top + innerH - ((v - min) / (max - min)) * innerH;
      const points = s.values.map((v, i) => ({ x: x(i), y: y(v), v }));
      const line = points
        .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`)
        .join(" ");
      const ticks = Array.from({ length: TICKS + 1 }, (_, t) => {
        const value = min + ((max - min) * t) / TICKS;
        return { value, y: y(value) };
      });
      return { ...s, points, line, ticks };
    });

    const areaPath =
      scaled.length > 0
        ? `${scaled[0].line} L${x(n - 1).toFixed(2)},${(PAD.top + innerH).toFixed(2)} L${x(0).toFixed(2)},${(PAD.top + innerH).toFixed(2)} Z`
        : "";

    return { scaled, areaPath, x };
  }, [labels, series, innerH, innerW]);

  const dataKey = useMemo(
    () =>
      `${labels.length}|${series
        .map((s) => `${s.label}:${s.values.join(",")}`)
        .join("|")}`,
    [labels, series],
  );

  /* animejs stroke-draw entrance, re-run when the data window changes. */
  useEffect(() => {
    const animations: Array<{ revert: () => void }> = [];
    pathRefs.current.forEach((path) => {
      if (!path) return;
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      animations.push(
        animate(path, {
          strokeDashoffset: [length, 0],
          duration: 900,
          ease: "outExpo",
        }),
      );
    });
    if (areaRef.current) {
      animations.push(
        animate(areaRef.current, {
          opacity: [0, 1],
          duration: 700,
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
    if (!rect || labels.length === 0) return;
    const px = ((event.clientX - rect.left) / rect.width) * W;
    const ratio = (px - PAD.left) / innerW;
    const index = Math.round(ratio * (labels.length - 1));
    const clamped = Math.max(0, Math.min(labels.length - 1, index));
    setHover({ index: clamped, xPct: (model.x(clamped) / W) * 100 });
  }

  const hoverIndex = hover?.index ?? null;
  const tooltipY =
    hoverIndex !== null && model.scaled.length > 0
      ? (Math.min(...model.scaled.map((s) => s.points[hoverIndex]?.y ?? PAD.top)) /
          height) *
        100
      : 0;

  return (
    <div className="min-w-0">
      {/* Legend */}
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        {model.scaled.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-2 text-sm text-muted">
            <span
              className="inline-block h-0.5 w-6 rounded-full"
              style={{ backgroundColor: s.color }}
            />
            {s.label}
          </span>
        ))}
      </div>

      <div ref={wrapRef} className="relative min-w-0">
        <svg
          viewBox={`0 0 ${W} ${height}`}
          className="block w-full"
          style={{ height: "auto" }}
          role="img"
          aria-label={`Line chart: ${series.map((s) => s.label).join(" and ")}`}
        >
          {/* Gridlines + left axis ticks */}
          {model.scaled[0]?.ticks.map((tick, i) => (
            <g key={`grid-${i}`}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={tick.y}
                y2={tick.y}
                style={{ stroke: "var(--color-line)" }}
                strokeWidth="1"
              />
              <text
                x={PAD.left - 8}
                y={tick.y + 3}
                textAnchor="end"
                fontSize="10"
                style={{ fill: "var(--color-muted)" }}
                fontFamily="var(--font-mono)"
              >
                {model.scaled[0].format(tick.value)}
              </text>
            </g>
          ))}

          {/* Right axis ticks (second series) */}
          {model.scaled[1]?.ticks.map((tick, i) => (
            <text
              key={`rtick-${i}`}
              x={W - PAD.right + 8}
              y={tick.y + 3}
              textAnchor="start"
              fontSize="10"
              style={{ fill: "var(--color-muted)" }}
              fontFamily="var(--font-mono)"
            >
              {model.scaled[1].format(tick.value)}
            </text>
          ))}

          {/* X labels */}
          {labels.map((label, i) => {
            const step = labels.length > 8 ? 2 : 1;
            if (i % step !== 0 && i !== labels.length - 1) return null;
            return (
              <text
                key={`x-${label}-${i}`}
                x={model.x(i)}
                y={height - 8}
                textAnchor="middle"
                fontSize="10"
                style={{ fill: "var(--color-muted)" }}
                fontFamily="var(--font-mono)"
              >
                {label}
              </text>
            );
          })}

          {/* Area fill for the primary series */}
          {area && model.scaled.length > 0 && (
            <path
              ref={areaRef}
              d={model.areaPath}
              style={{ fill: model.scaled[0].color }}
              opacity={0.08}
              stroke="none"
            />
          )}

          {/* Series lines */}
          {model.scaled.map((s, si) => (
            <path
              key={s.label}
              ref={(el) => {
                pathRefs.current[si] = el;
              }}
              d={s.line}
              fill="none"
              style={{ stroke: s.color }}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {/* Crosshair + active points */}
          {hoverIndex !== null && (
            <g>
              <line
                x1={model.x(hoverIndex)}
                x2={model.x(hoverIndex)}
                y1={PAD.top}
                y2={PAD.top + innerH}
                style={{ stroke: "var(--color-ink)" }}
                strokeOpacity="0.25"
                strokeWidth="1"
              />
              {model.scaled.map((s) => (
                <circle
                  key={`pt-${s.label}`}
                  cx={model.x(hoverIndex)}
                  cy={s.points[hoverIndex]?.y}
                  r="4"
                  style={{ fill: "var(--color-card)", stroke: s.color }}
                  strokeWidth="2"
                />
              ))}
            </g>
          )}

          {/* Pointer capture */}
          <rect
            x={PAD.left}
            y={PAD.top}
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
        {hoverIndex !== null && (
          <div
            className="pointer-events-none absolute z-10 min-w-36 -translate-x-1/2 rounded-lg border border-line bg-card px-3 py-2 shadow-[0_8px_24px_rgba(28,35,33,0.10)]"
            style={{
              left: `${Math.max(12, Math.min(88, hover?.xPct ?? 0))}%`,
              top: `calc(${tooltipY}% - 12px)`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <p className="mb-1 font-mono text-xs tabular-nums text-muted">
              {labels[hoverIndex]}
            </p>
            {model.scaled.map((s) => (
              <p
                key={`tt-${s.label}`}
                className="flex items-center justify-between gap-4 font-mono text-sm tabular-nums text-ink"
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.label}
                </span>
                <span className="font-semibold">
                  {s.format(s.points[hoverIndex]?.v ?? 0)}
                </span>
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
