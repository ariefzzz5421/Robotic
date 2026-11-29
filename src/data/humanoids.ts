/*
 * RoboIndex humanoid ranking — 2025 edition (editorial snapshot).
 *
 * Ranked by deployment maturity: shipping products and paid pilots
 * outrank demo-stage platforms. Heights and weights are the figures
 * published by each manufacturer (product spec sheets / SDK docs).
 * Photos are via Wikimedia Commons; robots without a freely licensed
 * photo carry imageUrl: null and render a designed fallback panel.
 */

export type CompanyType = "Private" | "Public" | "Big Tech";

export interface Humanoid {
  rank: number;
  robotName: string;
  company: string;
  companyType: CompanyType;
  country: string;
  status: string;
  heightCm: number;
  /** Null when no single figure is consistently published. */
  weightKg: number | null;
  note: string;
  /** Wikimedia Commons Special:FilePath URL, or null for the fallback panel. */
  imageUrl: string | null;
  /** Commons file-page credit line, or null when there is no photo. */
  imageCredit: string | null;
}

export const humanoids: Humanoid[] = [
  {
    rank: 1,
    robotName: "Optimus (Gen 2)",
    company: "Tesla",
    companyType: "Public",
    country: "USA",
    status: "In development · factory trials",
    heightCm: 173,
    weightKg: 57,
    note: "Tesla's bet that the car-factory playbook — scale, vertical integration, relentless cost-down — builds the humanoid.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Optimus_bot_at_Tesla_showroom_-_20251118_-_01.jpg?width=900",
    imageCredit:
      "Photo: Wikimedia Commons — Optimus bot at Tesla showroom - 20251118 - 01.jpg",
  },
  {
    rank: 2,
    robotName: "Figure 03",
    company: "Figure AI",
    companyType: "Private",
    country: "USA",
    status: "Pilot production",
    heightCm: 168,
    weightKg: 60,
    note: "The BMW-plant graduate: Figure's third generation is engineered for the production line, not the demo stage.",
    imageUrl: null,
    imageCredit: null,
  },
  {
    rank: 3,
    robotName: "G1",
    company: "Unitree Robotics",
    companyType: "Private",
    country: "China",
    status: "Shipping now",
    heightCm: 132,
    weightKg: 35,
    note: "The people's humanoid — you can order one today, at a price below many industrial robot arms.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Unitree_G1_Humanoid_Robot_-_Goodwood_Festival_of_Speed_(55631834179).jpg?width=900",
    imageCredit:
      "Photo: Wikimedia Commons — Unitree G1 Humanoid Robot - Goodwood Festival of Speed (55631834179).jpg",
  },
  {
    rank: 4,
    robotName: "NEO Gamma",
    company: "1X Technologies",
    companyType: "Private",
    country: "Norway / USA",
    status: "Home trials · pre-order",
    heightCm: 165,
    weightKg: 30,
    note: "A soft-bodied, knit-covered humanoid aimed at the living room instead of the loading dock.",
    imageUrl: null,
    imageCredit: null,
  },
  {
    rank: 5,
    robotName: "Atlas (electric)",
    company: "Boston Dynamics (Hyundai)",
    companyType: "Big Tech",
    country: "USA",
    status: "Enterprise pilots",
    heightCm: 190,
    weightKg: 90,
    note: "The research legend goes all-electric — 56 degrees of freedom, a self-swapping battery, and a day job at Hyundai.",
    imageUrl: null,
    imageCredit: null,
  },
  {
    rank: 6,
    robotName: "Digit",
    company: "Agility Robotics",
    companyType: "Private",
    country: "USA",
    status: "Commercially deployed",
    heightCm: 175,
    weightKg: 63,
    note: "The only humanoid here with a real shift schedule: moving totes in production warehouses for GXO and Amazon.",
    imageUrl: null,
    imageCredit: null,
  },
  {
    rank: 7,
    robotName: "Apollo",
    company: "Apptronik",
    companyType: "Private",
    country: "USA",
    status: "Warehouse pilots",
    heightCm: 173,
    weightKg: 73,
    note: "Apptronik's warehouse-first humanoid, in pilots with Mercedes-Benz and GXO Logistics.",
    imageUrl: null,
    imageCredit: null,
  },
  {
    rank: 8,
    robotName: "Walker S2",
    company: "UBTech",
    companyType: "Public",
    country: "China",
    status: "Industrial orders",
    heightCm: 176,
    weightKg: 70,
    note: "Swaps its own battery in about three minutes and clocks back in — built for 24/7 automotive lines.",
    imageUrl: null,
    imageCredit: null,
  },
  {
    rank: 9,
    robotName: "GR-2",
    company: "Fourier Intelligence",
    companyType: "Private",
    country: "China",
    status: "Research platform",
    heightCm: 175,
    weightKg: 63,
    note: "Fourier's dexterous research platform, aimed at embodied-AI labs that need hands as much as legs.",
    imageUrl: null,
    imageCredit: null,
  },
  {
    rank: 10,
    robotName: "Ameca",
    company: "Engineered Arts",
    companyType: "Private",
    country: "UK",
    status: "Research / interaction",
    heightCm: 187,
    weightKg: 49,
    note: "The face of human-robot interaction — uncannily expressive, and entirely unbothered about walking.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Ameca_Generation_1.jpg?width=900",
    imageCredit: "Photo: Wikimedia Commons — Ameca Generation 1.jpg",
  },
];
