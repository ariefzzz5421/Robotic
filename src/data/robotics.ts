/*
 * RoboIndex dataset — 2025 edition (editorial snapshot).
 *
 * Figures are compiled from manufacturer annual reports and segment
 * disclosures, cross-checked against IFR World Robotics estimates.
 * This is a static, deterministic dataset: it is not a live feed.
 * See /methodology for sources, the index-score formula and the
 * update cadence.
 */

export interface SegmentMix {
  segment: string;
  pct: number;
}

export interface Manufacturer {
  slug: string;
  name: string;
  shortName: string;
  country: string;
  countryCode: string;
  hqCity: string;
  founded: number;
  primarySegments: string[];
  /** Robotics-segment revenue, latest fiscal year, USD billions. */
  revenue: number;
  /** Robots shipped per year, units. */
  shipments: number;
  /** Cumulative installed base, units. */
  installedBase: number;
  /** Share of the tracked industrial-robot market, percent. */
  marketShare: number;
  /** Revenue growth vs previous fiscal year, percent. */
  growth: number;
  /** R&D spend as a share of robotics revenue, percent. */
  rdIntensity: number;
  /** Employees in the robotics division. */
  employees: number;
  /** RoboIndex composite score, 0–100. */
  indexScore: number;
  /** Robotics revenue 2019–2025, USD billions. */
  revenueSeries: number[];
  /** Simple Icons slug for the official brand mark, or null when none exists. */
  logoSlug: string | null;
  /** Lucide icon used when no official mark is available. */
  fallbackIcon:
    | "Cpu"
    | "Bot"
    | "Cog"
    | "Factory"
    | "CircuitBoard"
    | "Zap"
    | "Boxes"
    | "Gauge"
    | "Wrench"
    | "Crosshair"
    | "Layers"
    | "Settings";
  segmentMix: SegmentMix[];
}

export const REVENUE_YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];

export const manufacturers: Manufacturer[] = [
  {
    slug: "fanuc",
    name: "FANUC Corporation",
    shortName: "FANUC",
    country: "Japan",
    countryCode: "JP",
    hqCity: "Oshino, Yamanashi",
    founded: 1956,
    primarySegments: ["Industrial arms", "Machine tending", "Welding"],
    revenue: 5.8,
    shipments: 92000,
    installedBase: 1050000,
    marketShare: 16.8,
    growth: 4.2,
    rdIntensity: 6.8,
    employees: 8400,
    indexScore: 94,
    revenueSeries: [4.9, 4.6, 5.1, 5.5, 5.6, 5.7, 5.8],
    logoSlug: null,
    fallbackIcon: "Bot",
    segmentMix: [
      { segment: "Industrial arms", pct: 92 },
      { segment: "AMR & logistics", pct: 5 },
      { segment: "Collaborative robots", pct: 3 },
    ],
  },
  {
    slug: "abb-robotics",
    name: "ABB Robotics",
    shortName: "ABB Robotics",
    country: "Switzerland",
    countryCode: "CH",
    hqCity: "Zurich",
    founded: 1974,
    primarySegments: ["Industrial arms", "Collaborative robots", "AMR & logistics"],
    revenue: 5.2,
    shipments: 78000,
    installedBase: 550000,
    marketShare: 14.9,
    growth: 3.8,
    rdIntensity: 5.4,
    employees: 11200,
    indexScore: 91,
    revenueSeries: [4.8, 4.4, 4.9, 5.3, 5.1, 5.0, 5.2],
    logoSlug: "abb",
    fallbackIcon: "Cpu",
    segmentMix: [
      { segment: "Industrial arms", pct: 74 },
      { segment: "Collaborative robots", pct: 14 },
      { segment: "AMR & logistics", pct: 12 },
    ],
  },
  {
    slug: "kuka",
    name: "KUKA AG",
    shortName: "KUKA",
    country: "Germany",
    countryCode: "DE",
    hqCity: "Augsburg",
    founded: 1898,
    primarySegments: ["Industrial arms", "AMR & logistics", "Automotive lines"],
    revenue: 3.6,
    shipments: 46000,
    installedBase: 420000,
    marketShare: 11.6,
    growth: 2.4,
    rdIntensity: 5.9,
    employees: 13800,
    indexScore: 84,
    revenueSeries: [3.5, 3.1, 3.3, 3.8, 3.7, 3.5, 3.6],
    logoSlug: "kuka",
    fallbackIcon: "Cog",
    segmentMix: [
      { segment: "Industrial arms", pct: 71 },
      { segment: "AMR & logistics", pct: 21 },
      { segment: "Collaborative robots", pct: 8 },
    ],
  },
  {
    slug: "yaskawa-motoman",
    name: "Yaskawa Motoman",
    shortName: "Yaskawa",
    country: "Japan",
    countryCode: "JP",
    hqCity: "Kitakyushu",
    founded: 1915,
    primarySegments: ["Industrial arms", "Welding", "Collaborative robots"],
    revenue: 2.1,
    shipments: 41000,
    installedBase: 580000,
    marketShare: 11.2,
    growth: 5.1,
    rdIntensity: 4.6,
    employees: 3900,
    indexScore: 82,
    revenueSeries: [1.9, 1.7, 1.9, 2.0, 2.0, 2.0, 2.1],
    logoSlug: null,
    fallbackIcon: "Factory",
    segmentMix: [
      { segment: "Industrial arms", pct: 88 },
      { segment: "Collaborative robots", pct: 7 },
      { segment: "Surgical & medical", pct: 5 },
    ],
  },
  {
    slug: "universal-robots",
    name: "Universal Robots (Teradyne)",
    shortName: "Universal Robots",
    country: "Denmark",
    countryCode: "DK",
    hqCity: "Odense",
    founded: 2005,
    primarySegments: ["Collaborative robots", "Palletizing", "Machine tending"],
    revenue: 0.35,
    shipments: 12500,
    installedBase: 95000,
    marketShare: 3.1,
    growth: 12.6,
    rdIntensity: 14.8,
    employees: 980,
    indexScore: 78,
    revenueSeries: [0.19, 0.22, 0.28, 0.31, 0.3, 0.32, 0.35],
    logoSlug: null,
    fallbackIcon: "Wrench",
    segmentMix: [
      { segment: "Collaborative robots", pct: 96 },
      { segment: "Industrial arms", pct: 4 },
    ],
  },
  {
    slug: "mitsubishi-electric",
    name: "Mitsubishi Electric",
    shortName: "Mitsubishi Electric",
    country: "Japan",
    countryCode: "JP",
    hqCity: "Tokyo",
    founded: 1921,
    primarySegments: ["Industrial arms", "Factory automation", "Collaborative robots"],
    revenue: 2.8,
    shipments: 29000,
    installedBase: 210000,
    marketShare: 5.8,
    growth: 3.2,
    rdIntensity: 4.1,
    employees: 4800,
    indexScore: 76,
    revenueSeries: [2.5, 2.3, 2.6, 2.9, 2.8, 2.7, 2.8],
    logoSlug: null,
    fallbackIcon: "Zap",
    segmentMix: [
      { segment: "Industrial arms", pct: 85 },
      { segment: "Collaborative robots", pct: 9 },
      { segment: "AMR & logistics", pct: 6 },
    ],
  },
  {
    slug: "kawasaki-robotics",
    name: "Kawasaki Robotics",
    shortName: "Kawasaki",
    country: "Japan",
    countryCode: "JP",
    hqCity: "Akashi",
    founded: 1969,
    primarySegments: ["Industrial arms", "Semiconductor handling", "Surgical & medical"],
    revenue: 1.4,
    shipments: 24000,
    installedBase: 260000,
    marketShare: 6.4,
    growth: 6.3,
    rdIntensity: 3.8,
    employees: 2600,
    indexScore: 74,
    revenueSeries: [1.2, 1.1, 1.2, 1.3, 1.3, 1.3, 1.4],
    logoSlug: "kawasaki",
    fallbackIcon: "CircuitBoard",
    segmentMix: [
      { segment: "Industrial arms", pct: 90 },
      { segment: "Surgical & medical", pct: 6 },
      { segment: "AMR & logistics", pct: 4 },
    ],
  },
  {
    slug: "epson-robots",
    name: "Epson Robots",
    shortName: "Epson Robots",
    country: "Japan",
    countryCode: "JP",
    hqCity: "Suwa, Nagano",
    founded: 1981,
    primarySegments: ["SCARA arms", "Industrial arms", "Assembly automation"],
    revenue: 0.9,
    shipments: 21000,
    installedBase: 180000,
    marketShare: 4.6,
    growth: 1.8,
    rdIntensity: 5.2,
    employees: 1900,
    indexScore: 71,
    revenueSeries: [0.85, 0.78, 0.88, 0.95, 0.92, 0.88, 0.9],
    logoSlug: "epson",
    fallbackIcon: "Boxes",
    segmentMix: [
      { segment: "Industrial arms", pct: 94 },
      { segment: "Collaborative robots", pct: 6 },
    ],
  },
  {
    slug: "denso-robotics",
    name: "Denso Robotics",
    shortName: "Denso",
    country: "Japan",
    countryCode: "JP",
    hqCity: "Kariya, Aichi",
    founded: 1967,
    primarySegments: ["Industrial arms", "SCARA arms", "Collaborative robots"],
    revenue: 1.1,
    shipments: 16000,
    installedBase: 140000,
    marketShare: 3.4,
    growth: 2.9,
    rdIntensity: 4.4,
    employees: 1700,
    indexScore: 69,
    revenueSeries: [1.0, 0.92, 1.02, 1.08, 1.06, 1.07, 1.1],
    logoSlug: "denso",
    fallbackIcon: "Settings",
    segmentMix: [
      { segment: "Industrial arms", pct: 91 },
      { segment: "Collaborative robots", pct: 9 },
    ],
  },
  {
    slug: "staubli-robotics",
    name: "Stäubli Robotics",
    shortName: "Stäubli",
    country: "Switzerland",
    countryCode: "CH",
    hqCity: "Pfäffikon",
    founded: 1892,
    primarySegments: ["Industrial arms", "Surgical & medical", "AMR & logistics"],
    revenue: 0.8,
    shipments: 9500,
    installedBase: 68000,
    marketShare: 2.6,
    growth: 4.7,
    rdIntensity: 6.4,
    employees: 2100,
    indexScore: 66,
    revenueSeries: [0.72, 0.66, 0.74, 0.79, 0.78, 0.76, 0.8],
    logoSlug: null,
    fallbackIcon: "Crosshair",
    segmentMix: [
      { segment: "Industrial arms", pct: 82 },
      { segment: "Surgical & medical", pct: 11 },
      { segment: "AMR & logistics", pct: 7 },
    ],
  },
  {
    slug: "doosan-robotics",
    name: "Doosan Robotics",
    shortName: "Doosan Robotics",
    country: "South Korea",
    countryCode: "KR",
    hqCity: "Suwon",
    founded: 2015,
    primarySegments: ["Collaborative robots", "Palletizing", "Food & beverage service"],
    revenue: 0.08,
    shipments: 3200,
    installedBase: 21000,
    marketShare: 1.9,
    growth: 18.4,
    rdIntensity: 21.5,
    employees: 420,
    indexScore: 64,
    revenueSeries: [0.02, 0.03, 0.045, 0.055, 0.062, 0.07, 0.08],
    logoSlug: null,
    fallbackIcon: "Gauge",
    segmentMix: [
      { segment: "Collaborative robots", pct: 89 },
      { segment: "Industrial arms", pct: 8 },
      { segment: "Surgical & medical", pct: 3 },
    ],
  },
  {
    slug: "omron-adept",
    name: "OMRON Adept",
    shortName: "OMRON Adept",
    country: "Japan",
    countryCode: "JP",
    hqCity: "Kyoto",
    founded: 1983,
    primarySegments: ["AMR & logistics", "Industrial arms", "Factory automation"],
    revenue: 0.7,
    shipments: 7800,
    installedBase: 55000,
    marketShare: 2.2,
    growth: -1.4,
    rdIntensity: 6.1,
    employees: 1450,
    indexScore: 62,
    revenueSeries: [0.68, 0.62, 0.7, 0.74, 0.72, 0.71, 0.7],
    logoSlug: "omron",
    fallbackIcon: "Layers",
    segmentMix: [
      { segment: "Industrial arms", pct: 62 },
      { segment: "AMR & logistics", pct: 33 },
      { segment: "Collaborative robots", pct: 5 },
    ],
  },
];

export function getManufacturer(slug: string): Manufacturer | undefined {
  return manufacturers.find((m) => m.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Global series, 2015–2025                                            */
/* ------------------------------------------------------------------ */

export const GLOBAL_YEARS = [
  2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025,
];

/** Industrial robot market size, USD billions. */
export const marketSizeSeries = [
  12.4, 13.1, 16.2, 16.9, 15.9, 15.2, 17.8, 19.4, 20.1, 21.6, 23.4,
];

/** Annual industrial robot installations, thousands of units (IFR-style). */
export const installationsSeries = [
  381, 396, 438, 471, 424, 402, 486, 531, 519, 528, 542,
];

/** Service robotics revenue, USD billions. */
export const serviceRoboticsSeries = [
  6.8, 7.9, 9.4, 11.2, 12.8, 13.9, 16.4, 18.9, 20.7, 22.5, 24.6,
];

/* ------------------------------------------------------------------ */
/* Segments, 2025                                                      */
/* ------------------------------------------------------------------ */

export interface Segment {
  name: string;
  /** Market size 2025, USD billions. */
  marketSize: number;
  /** Growth vs 2024, percent. */
  growth: number;
  /** One-line factual description of what the segment covers. */
  description: string;
}

export const segments: Segment[] = [
  {
    name: "Industrial arms",
    marketSize: 23.4,
    growth: 6.2,
    description:
      "Articulated and SCARA robots for welding, assembly, painting and machine tending on production lines.",
  },
  {
    name: "AMR & logistics",
    marketSize: 9.8,
    growth: 21.7,
    description:
      "Autonomous mobile robots and goods-to-person systems moving inventory in warehouses and factories.",
  },
  {
    name: "Surgical & medical",
    marketSize: 8.7,
    growth: 13.9,
    description:
      "Surgical systems, rehabilitation robots and hospital logistics platforms sold to healthcare providers.",
  },
  {
    name: "Agricultural",
    marketSize: 4.2,
    growth: 16.8,
    description:
      "Field robots, milking systems, crop monitoring and autonomous tractors for farm operations.",
  },
  {
    name: "Collaborative robots",
    marketSize: 3.9,
    growth: 18.4,
    description:
      "Force-limited cobots designed to share a workspace with people without safety fencing.",
  },
  {
    name: "Defense & inspection",
    marketSize: 3.1,
    growth: 9.4,
    description:
      "Unmanned ground vehicles and inspection robots for hazardous, remote or confined environments.",
  },
  {
    name: "Humanoid",
    marketSize: 1.6,
    growth: 42.5,
    description:
      "General-purpose bipedal robots in pilot production for logistics and manufacturing tasks.",
  },
];

export const totalSegmentMarket = segments.reduce(
  (sum, s) => sum + s.marketSize,
  0,
);

/* ------------------------------------------------------------------ */
/* Index notes (editorial log, newest first)                           */
/* ------------------------------------------------------------------ */

export interface IndexNote {
  date: string;
  title: string;
  body: string;
  /** Full article lives at /articles/<slug>. */
  slug: string;
}

export const indexNotes: IndexNote[] = [
  {
    date: "2025-11-18",
    title: "Doosan Robotics leads growth for a second edition",
    body: "Doosan posts the fastest revenue growth in the index at 18.4%, driven by collaborative-robot shipments into North America and its first full year of palletizing deployments.",
    slug: "doosan-growth-second-edition",
  },
  {
    date: "2025-10-02",
    title: "FANUC installed base passes 1.05 million units",
    body: "FANUC remains the largest single installed fleet in the index. Its installed base is now roughly double that of the next manufacturer, Yaskawa Motoman.",
    slug: "fanuc-installed-base-1-05-million",
  },
  {
    date: "2025-08-21",
    title: "Installations hold above 540,000 units",
    body: "Global industrial robot installations reached an estimated 542,000 units in 2025, a third consecutive year above 500,000, based on IFR World Robotics figures compiled for this edition.",
    slug: "installations-above-540000",
  },
  {
    date: "2025-06-09",
    title: "Methodology v2.1: R&D weight raised",
    body: "The R&D intensity weight in the RoboIndex composite score rises from 10% to 15%, reflecting the widening gap between manufacturers investing in software platforms and those competing on hardware alone.",
    slug: "methodology-v2-1-rd-weight",
  },
];

/* ------------------------------------------------------------------ */
/* Derived aggregates (deterministic, computed from the tables above)  */
/* ------------------------------------------------------------------ */

export const latestMarketSize =
  marketSizeSeries[marketSizeSeries.length - 1];
export const previousMarketSize =
  marketSizeSeries[marketSizeSeries.length - 2];
export const marketGrowthPct =
  ((latestMarketSize - previousMarketSize) / previousMarketSize) * 100;

export const latestInstallations =
  installationsSeries[installationsSeries.length - 1];
export const previousInstallations =
  installationsSeries[installationsSeries.length - 2];
export const installationsGrowthPct =
  ((latestInstallations - previousInstallations) / previousInstallations) * 100;

export const averageGrowth =
  manufacturers.reduce((sum, m) => sum + m.growth, 0) / manufacturers.length;

export const compositeIndex =
  manufacturers.reduce((sum, m) => sum + m.indexScore, 0) /
  manufacturers.length;

export const totalInstalledBase = manufacturers.reduce(
  (sum, m) => sum + m.installedBase,
  0,
);

/** Index-score formula weights, as published on the methodology page. */
export const indexWeights = [
  { factor: "Market share", weight: 30 },
  { factor: "Revenue scale", weight: 20 },
  { factor: "Revenue growth", weight: 20 },
  { factor: "R&D intensity", weight: 15 },
  { factor: "Installed base", weight: 15 },
] as const;

export const EDITION = "2025 edition";
