/*
 * RoboIndex units dataset — robot units per year, 2020–2026.
 *
 * Backs the homepage master-detail stacked column chart (v5 §7
 * Pattern A). Every figure below is documented; nothing is a live
 * feed and nothing is randomised.
 *
 * YEARLY TOTALS — IFR World Robotics industrial-robot installations:
 *   2020   384,000   published (World Robotics 2021)
 *   2021   517,385   published (World Robotics 2022)
 *   2022   552,946   published (World Robotics 2024)
 *   2023   541,302   published (World Robotics 2024)
 *   2024   542,000   published (World Robotics 2025)
 *   2025   575,000   IFR FORECAST published in World Robotics 2025
 *                    (+6% growth outlook, September 2025)
 *   2026   615,000   ROBOINDEX ESTIMATE, interpolated on IFR's
 *                    published outlook (575,000 in 2025 rising past
 *                    700,000 by 2028). Flagged as an estimate here
 *                    and on /methodology; the UI shows no label.
 *
 * MANUFACTURER SPLIT — the edition's tracked market shares from
 * src/data/robotics.ts (FANUC 16.8%, ABB 14.9%, KUKA 11.6%,
 * Yaskawa 11.2%) applied uniformly to each year's IFR total. The
 * site publishes no per-year share history, so the split is a
 * model on a constant-share basis; it is computed from the same
 * `manufacturers` table the rest of the site uses, so the chart
 * cannot drift from the ranking pages.
 *
 * HUMANOID SEGMENTS — unit sales, tiny next to the industrial
 * totals (under 1.2% in every year), counted on top of the
 * industrial split's remainder:
 *   Unitree (prospectus unit sales — units SOLD, STAR Market IPO
 *   prospectus as reported by Gasgoo and read in the original by
 *   Robotica Guide):
 *     2020–2022  0 — no humanoid product; the first, H1, launched
 *                August 2023, so the segment folds into Other.
 *     2023       5 sold (9 produced)
 *     2024       412 sold (537 shipped)
 *     2025       5,215 sold (5,511 shipped)
 *     2026       20,000 — ESTIMATE: Unitree's published 2026
 *                shipment target.
 *   Tesla / Figure (combined pilot segment):
 *     2020–2023  0 — prototypes and pilots only (Optimus unveiled
 *                2021, Figure founded 2022); folds into Other.
 *     2024       100 — ESTIMATE, pilot scale: Figure 02's BMW
 *                deployment fleet plus Tesla's internal Gen 2
 *                builds; neither company shipped commercially.
 *     2025       300 — reported US humanoid shipments for 2025 put
 *                Tesla at ~150 units and Figure at ~150 units.
 *     2026       6,000 — ESTIMATE from reported 2026 production
 *                run-rates (Tesla ~1,000/month at Fremont, Figure
 *                at one robot/hour by May 2026), set far below
 *                both companies' stated targets.
 *
 * OTHER — computed as total − named segments, every year. It holds
 * every other industrial maker (Kawasaki, Mitsubishi Electric,
 * Epson, Universal Robots, the Chinese supplier base, …) plus the
 * humanoid makers not broken out (AgiBot, UBTech, Agility, …).
 */

import { getManufacturer } from "./robotics";

export const UNIT_YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];

export type UnitTotalKind = "published" | "ifr-forecast" | "estimate";

export interface UnitYear {
  year: number;
  /** Total robot units installed/shipped that year (IFR basis). */
  total: number;
  totalKind: UnitTotalKind;
}

export const unitTotals: UnitYear[] = [
  { year: 2020, total: 384000, totalKind: "published" },
  { year: 2021, total: 517385, totalKind: "published" },
  { year: 2022, total: 552946, totalKind: "published" },
  { year: 2023, total: 541302, totalKind: "published" },
  { year: 2024, total: 542000, totalKind: "published" },
  { year: 2025, total: 575000, totalKind: "ifr-forecast" },
  { year: 2026, total: 615000, totalKind: "estimate" },
];

export type UnitSegmentId =
  | "fanuc"
  | "yaskawa"
  | "abb"
  | "kuka"
  | "unitree"
  | "tesla-figure"
  | "other";

export interface UnitSegment {
  id: UnitSegmentId;
  label: string;
  /** Stack colour (theme-aware CSS colour). */
  color: string;
  /**
   * How this segment's values are derived: a market-share model on
   * the IFR totals, reported unit sales, an estimate, or the
   * computed remainder.
   */
  basis: "share-model" | "reported" | "estimate" | "remainder";
}

export const unitSegments: UnitSegment[] = [
  { id: "fanuc", label: "FANUC", color: "var(--color-accent)", basis: "share-model" },
  {
    id: "yaskawa",
    label: "Yaskawa",
    color: "color-mix(in srgb, var(--color-sage) 55%, var(--color-ink))",
    basis: "share-model",
  },
  { id: "abb", label: "ABB", color: "var(--color-ink)", basis: "share-model" },
  { id: "kuka", label: "KUKA", color: "var(--color-sage)", basis: "share-model" },
  {
    id: "unitree",
    label: "Unitree",
    color: "color-mix(in srgb, var(--color-accent) 58%, var(--color-paper))",
    basis: "reported",
  },
  {
    id: "tesla-figure",
    label: "Tesla/Figure",
    color: "color-mix(in srgb, var(--color-accent) 32%, var(--color-sage))",
    basis: "estimate",
  },
  {
    id: "other",
    label: "Other",
    color: "color-mix(in srgb, var(--color-muted) 42%, var(--color-paper))",
    basis: "remainder",
  },
];

/** Edition market shares (percent) keyed by segment, from robotics.ts. */
const shareBySegment: Partial<Record<UnitSegmentId, number>> = {
  fanuc: getManufacturer("fanuc")?.marketShare ?? 0,
  abb: getManufacturer("abb-robotics")?.marketShare ?? 0,
  kuka: getManufacturer("kuka")?.marketShare ?? 0,
  yaskawa: getManufacturer("yaskawa-motoman")?.marketShare ?? 0,
};

/** Humanoid unit sales by year (see header for basis per figure). */
const humanoidUnits: Record<"unitree" | "tesla-figure", Record<number, number>> = {
  unitree: { 2020: 0, 2021: 0, 2022: 0, 2023: 5, 2024: 412, 2025: 5215, 2026: 20000 },
  "tesla-figure": { 2020: 0, 2021: 0, 2022: 0, 2023: 0, 2024: 100, 2025: 300, 2026: 6000 },
};

export interface UnitYearRow extends UnitYear {
  /** Units per segment for this year; sums exactly to `total`. */
  segments: Record<UnitSegmentId, number>;
}

function buildRow(year: UnitYear): UnitYearRow {
  const segments = {} as Record<UnitSegmentId, number>;
  let named = 0;
  for (const segment of unitSegments) {
    if (segment.id === "other") continue;
    const share = shareBySegment[segment.id];
    const value =
      share !== undefined
        ? Math.round((year.total * share) / 100)
        : (humanoidUnits[segment.id as "unitree" | "tesla-figure"]?.[year.year] ?? 0);
    segments[segment.id] = value;
    named += value;
  }
  segments.other = year.total - named;
  return { ...year, segments };
}

export const unitSeries: UnitYearRow[] = unitTotals.map(buildRow);

export function getUnitYear(year: number): UnitYearRow | undefined {
  return unitSeries.find((row) => row.year === year);
}

/** Largest segment in a year (Other excluded — it is a remainder). */
export function topManufacturer(
  row: UnitYearRow,
): { segment: UnitSegment; units: number; sharePct: number } {
  let best: UnitSegment = unitSegments[0];
  let bestUnits = -1;
  for (const segment of unitSegments) {
    if (segment.id === "other") continue;
    const units = row.segments[segment.id];
    if (units > bestUnits) {
      best = segment;
      bestUnits = units;
    }
  }
  return {
    segment: best,
    units: bestUnits,
    sharePct: (bestUnits / row.total) * 100,
  };
}

export const unitSources = [
  { label: "IFR World Robotics", url: "https://ifr.org/worldrobotics/" },
  {
    label: "The Robot Report — World Robotics 2025",
    url: "https://www.therobotreport.com/ifr-industrial-robot-deployments-have-doubled-in-10-years/",
  },
  {
    label: "Gasgoo — Unitree IPO prospectus",
    url: "https://autonews.gasgoo.com/articles/news/unitree-robotics-ipo-reaches-key-milestone-2036052042919866369",
  },
];
