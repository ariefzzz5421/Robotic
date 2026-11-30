/*
 * RoboIndex humanoid ranking — 2025 edition (editorial snapshot).
 *
 * Ranked by deployment maturity: shipping products and paid pilots
 * outrank demo-stage platforms. Heights and weights are the figures
 * published by each manufacturer (product spec sheets / SDK docs).
 * Photos are via Wikimedia Commons; robots without a freely licensed
 * photo carry imageUrl: null and render a designed fallback panel.
 *
 * Private-company valuations are the last widely reported funding-round
 * figures (labelled with their year) — editorial snapshots compiled
 * from public funding reports, not live market prices.
 */

export type CompanyType = "Private" | "Public" | "Big Tech";

export type HumanoidFinance =
  | {
      kind: "valuation";
      label: string;
      year: number | null;
      sourceName: string;
      sourceUrl: string;
    }
  | { kind: "listed"; label: string; sourceName: string; sourceUrl: string }
  | { kind: "parent"; label: string; sourceName: string; sourceUrl: string };

export interface Humanoid {
  rank: number;
  slug: string;
  robotName: string;
  company: string;
  /** Simple Icons slug for the company logo attempt; falls back by design. */
  companyMarkSlug: string;
  companyType: CompanyType;
  country: string;
  /** Headquarters, city + country. */
  hq: string;
  /** Company founding year. */
  founded: number;
  finance: HumanoidFinance;
  status: string;
  heightCm: number;
  /** Null when no single figure is consistently published. */
  weightKg: number | null;
  note: string;
  /** Two-sentence editorial profile for the detail page. */
  about: string;
  /** Wikimedia Commons Special:FilePath URL, or null for the fallback panel. */
  imageUrl: string | null;
  /**
   * Raw Commons credit line — backend metadata only (data provenance);
   * never rendered in the UI (v4 Section 2). Null when there is no photo.
   */
  imageCredit: string | null;
  /** Canonical Commons file page for the photo (UI `Source` link), or null. */
  sourceUrl: string | null;
}

export const humanoids: Humanoid[] = [
  {
    rank: 1,
    slug: "tesla-optimus",
    robotName: "Optimus (Gen 2)",
    company: "Tesla",
    companyMarkSlug: "tesla",
    companyType: "Public",
    country: "USA",
    hq: "Austin, USA",
    founded: 2003,
    finance: {
      kind: "listed",
      label: "NASDAQ: TSLA",
      sourceName: "Tesla Investor Relations",
      sourceUrl: "https://ir.tesla.com/",
    },
    status: "In development · factory trials",
    heightCm: 173,
    weightKg: 57,
    note: "Tesla's bet that the car-factory playbook — scale, vertical integration, relentless cost-down — builds the humanoid.",
    about:
      "Optimus is Tesla's general-purpose humanoid, built on the company's vehicle actuation, battery and AI stack and trained with the same end-to-end neural-network approach as its driver-assistance software. Tesla has been running the robots on internal tasks at its own factories while iterating the design toward a production version, with high-volume manufacturing as the stated goal.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Optimus_bot_at_Tesla_showroom_-_20251118_-_01.jpg?width=900",
    imageCredit:
      "Photo: Wikimedia Commons — Optimus bot at Tesla showroom - 20251118 - 01.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Optimus_bot_at_Tesla_showroom_-_20251118_-_01.jpg",
  },
  {
    rank: 2,
    slug: "figure-03",
    robotName: "Figure 03",
    company: "Figure AI",
    companyMarkSlug: "figureai",
    companyType: "Private",
    country: "USA",
    hq: "Sunnyvale, USA",
    founded: 2022,
    finance: {
      kind: "valuation",
      label: "$39B",
      year: 2025,
      sourceName: "TechCrunch",
      sourceUrl:
        "https://techcrunch.com/2025/09/16/figure-reaches-39b-valuation-in-latest-funding-round/",
    },
    status: "Pilot production",
    heightCm: 168,
    weightKg: 60,
    note: "The BMW-plant graduate: Figure's third generation is engineered for the production line, not the demo stage.",
    about:
      "Figure 03 is the third-generation humanoid from Figure AI, designed around manufacturability and powered by Helix, the company's vision-language-action model. Figure built its profile on a deployment at BMW Manufacturing in South Carolina and is scaling output at its BotQ factory toward commercial rollouts in factories and, later, homes.",
    imageUrl: null,
    imageCredit: null,
    sourceUrl: null,
  },
  {
    rank: 3,
    slug: "unitree-g1",
    robotName: "G1",
    company: "Unitree Robotics",
    companyMarkSlug: "unitree",
    companyType: "Public",
    country: "China",
    hq: "Hangzhou, China",
    founded: 2016,
    finance: {
      kind: "listed",
      label: "SSE STAR: 688836",
      sourceName: "AP",
      sourceUrl:
        "https://www.barchart.com/story/news/3920689/shares-in-chinese-humanoid-robot-maker-unitree-soar-in-its-shanghai-trading-debut",
    },
    status: "Shipping now",
    heightCm: 132,
    weightKg: 35,
    note: "The people's humanoid — you can order one today, at a price below many industrial robot arms.",
    about:
      "The G1 is Unitree's compact humanoid, sold openly online from about $16,000 — a fraction of what most rivals charge — which has made it a default platform for research labs, developers and robot-sport leagues. Unitree ships the G1 in volume today, trading the polish of enterprise rivals for price, availability and a fast iteration cycle. Unitree listed on Shanghai's STAR Market on 19 Aug 2026 (ticker 688836), closing its debut 460% above its IPO price.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Unitree_G1_Humanoid_Robot_-_Goodwood_Festival_of_Speed_(55631834179).jpg?width=900",
    imageCredit:
      "Photo: Wikimedia Commons — Unitree G1 Humanoid Robot - Goodwood Festival of Speed (55631834179).jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Unitree_G1_Humanoid_Robot_-_Goodwood_Festival_of_Speed_(55631834179).jpg",
  },
  {
    rank: 4,
    slug: "1x-neo-gamma",
    robotName: "NEO Gamma",
    company: "1X Technologies",
    companyMarkSlug: "1x",
    companyType: "Private",
    country: "Norway / USA",
    hq: "Norway & USA",
    founded: 2014,
    finance: {
      kind: "valuation",
      label: "$820M",
      year: 2024,
      sourceName: "Wikipedia",
      sourceUrl: "https://en.wikipedia.org/wiki/1X_Technologies",
    },
    status: "Home trials · pre-order",
    heightCm: 165,
    weightKg: 30,
    note: "A soft-bodied, knit-covered humanoid aimed at the living room instead of the loading dock.",
    about:
      "NEO Gamma is 1X's soft-bodied home humanoid, wrapped in a knitted suit with tendon-driven actuation designed to be safe around people and furniture. Rather than factories, 1X is targeting household chores, placing early units in real homes to gather the training data its autonomy stack needs.",
    imageUrl: null,
    imageCredit: null,
    sourceUrl: null,
  },
  {
    rank: 5,
    slug: "boston-dynamics-atlas",
    robotName: "Atlas (electric)",
    company: "Boston Dynamics (Hyundai)",
    companyMarkSlug: "bostondynamics",
    companyType: "Big Tech",
    country: "USA",
    hq: "Waltham, USA",
    founded: 1992,
    finance: {
      kind: "parent",
      label: "Hyundai Motor Group",
      sourceName: "Boston Dynamics",
      sourceUrl: "https://www.bostondynamics.com/about",
    },
    status: "Enterprise pilots",
    heightCm: 190,
    weightKg: 90,
    note: "The research legend goes all-electric — 56 degrees of freedom, a self-swapping battery, and a day job at Hyundai.",
    about:
      "The electric Atlas is the production successor to Boston Dynamics' hydraulic research icon, with 56 degrees of freedom, joints that rotate beyond human range and a battery the robot swaps itself. Owned by Hyundai Motor Group, Boston Dynamics is piloting Atlas in manufacturing operations as it turns a decade of research into a commercial product.",
    imageUrl: null,
    imageCredit: null,
    sourceUrl: null,
  },
  {
    rank: 6,
    slug: "agility-digit",
    robotName: "Digit",
    company: "Agility Robotics",
    companyMarkSlug: "agilityrobotics",
    companyType: "Public",
    country: "USA",
    hq: "Salem, USA",
    founded: 2015,
    finance: {
      kind: "listed",
      label: "NASDAQ: AGLT",
      sourceName: "GlobeNewswire",
      sourceUrl:
        "https://finviz.com/news/416681/agility-becomes-first-us-publicly-listed-pure-play-humanoid-robotics-company-begins-trading-today-on-nasdaq-as-aglt",
    },
    status: "Commercially deployed",
    heightCm: 175,
    weightKg: 63,
    note: "The only humanoid here with a real shift schedule: moving totes in production warehouses for GXO and Amazon.",
    about:
      "Digit is a two-legged warehouse humanoid built for one job: moving totes and boxes in facilities designed for people. It is the ranking's deployment leader, working paid shifts for GXO Logistics — the first humanoid deployed under a commercial robots-as-a-service agreement — with Amazon also testing the platform. Agility went public on 5 Nov 2026 via its merger with Churchill Capital Corp XI, trading on Nasdaq as AGLT after a $465M raise.",
    imageUrl: null,
    imageCredit: null,
    sourceUrl: null,
  },
  {
    rank: 7,
    slug: "apptronik-apollo",
    robotName: "Apollo",
    company: "Apptronik",
    companyMarkSlug: "apptronik",
    companyType: "Private",
    country: "USA",
    hq: "Austin, USA",
    founded: 2016,
    finance: {
      kind: "valuation",
      label: "$5B",
      year: 2025,
      sourceName: "Dealroom",
      sourceUrl:
        "https://dealroom.co/news/123434-apptronik-advances-toward-500m-funding-target-at-a-5b-valuation/",
    },
    status: "Warehouse pilots",
    heightCm: 173,
    weightKg: 73,
    note: "Apptronik's warehouse-first humanoid, in pilots with Mercedes-Benz and GXO Logistics.",
    about:
      "Apollo is Apptronik's warehouse-and-factory humanoid, spun out of the University of Texas at Austin team that helped build NASA's Valkyrie robot. It is in pilots with Mercedes-Benz and GXO Logistics, and Apptronik works with Google DeepMind on the Gemini Robotics models that power its behaviour.",
    imageUrl: null,
    imageCredit: null,
    sourceUrl: null,
  },
  {
    rank: 8,
    slug: "ubtech-walker-s2",
    robotName: "Walker S2",
    company: "UBTech",
    companyMarkSlug: "ubtech",
    companyType: "Public",
    country: "China",
    hq: "Shenzhen, China",
    founded: 2012,
    finance: {
      kind: "listed",
      label: "HKEX: 9880",
      sourceName: "Hong Kong Stock Exchange",
      sourceUrl: "https://www.hkex.com.hk/",
    },
    status: "Industrial orders",
    heightCm: 176,
    weightKg: 70,
    note: "Swaps its own battery in about three minutes and clocks back in — built for 24/7 automotive lines.",
    about:
      "Walker S2 is UBTech's industrial humanoid for automotive production lines, notable for autonomously swapping its own battery in about three minutes so it can run around the clock. Earlier Walker S models have been deployed on automotive lines including BYD's and Zeekr's, and UBTech reports growing industrial orders for the S2.",
    imageUrl: null,
    imageCredit: null,
    sourceUrl: null,
  },
  {
    rank: 9,
    slug: "fourier-gr-2",
    robotName: "GR-2",
    company: "Fourier Intelligence",
    companyMarkSlug: "fourierintelligence",
    companyType: "Private",
    country: "China",
    hq: "Shanghai, China",
    founded: 2015,
    finance: {
      kind: "valuation",
      label: "$1.2B",
      year: 2025,
      sourceName: "The Robotics Media",
      sourceUrl: "https://theroboticsmedia.com/company/fourier-intelligence",
    },
    status: "Research platform",
    heightCm: 175,
    weightKg: 63,
    note: "Fourier's dexterous research platform, aimed at embodied-AI labs that need hands as much as legs.",
    about:
      "GR-2 is Fourier's full-size humanoid platform, built by a Shanghai company that made its name in rehabilitation robotics and exoskeletons. With force-sensing actuation and dexterous hands across 53 degrees of freedom, it is aimed primarily at research institutions and developers building embodied-AI applications.",
    imageUrl: null,
    imageCredit: null,
    sourceUrl: null,
  },
  {
    rank: 10,
    slug: "engineered-arts-ameca",
    robotName: "Ameca",
    company: "Engineered Arts",
    companyMarkSlug: "engineeredarts",
    companyType: "Private",
    country: "UK",
    hq: "Falmouth, UK",
    founded: 2004,
    finance: {
      kind: "valuation",
      label: "Undisclosed",
      year: null,
      sourceName: "Engineered Arts",
      sourceUrl: "https://www.engineeredarts.co.uk/",
    },
    status: "Research / interaction",
    heightCm: 187,
    weightKg: 49,
    note: "The face of human-robot interaction — uncannily expressive, and entirely unbothered about walking.",
    about:
      "Ameca is a human-robot interaction platform whose strength is its face: a dense array of actuators produces expressions realistic enough to make it a fixture at museums, conferences and research labs worldwide. Engineered Arts, building entertainment robots in Cornwall since 2004, sells Ameca as a research and engagement platform rather than a worker — it does not walk.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Ameca_Generation_1.jpg?width=900",
    imageCredit: "Photo: Wikimedia Commons — Ameca Generation 1.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ameca_Generation_1.jpg",
  },
];

export function getHumanoid(slug: string): Humanoid | undefined {
  return humanoids.find((h) => h.slug === slug);
}

/**
 * Client-safe view of a humanoid: the raw `imageCredit` provenance
 * string is backend metadata and is stripped before the object is
 * passed to client components, so it never reaches rendered output.
 */
export type PublicHumanoid = Omit<Humanoid, "imageCredit">;

export function toPublicHumanoid(h: Humanoid): PublicHumanoid {
  const copy: Partial<Humanoid> = { ...h };
  delete copy.imageCredit;
  return copy as PublicHumanoid;
}
