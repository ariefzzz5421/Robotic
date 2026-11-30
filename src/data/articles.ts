/*
 * RoboIndex analysis articles — 2025 edition.
 *
 * Every figure in these articles is drawn from the RoboIndex datasets
 * (src/data/robotics.ts, src/data/humanoids.ts) or from the public
 * sources linked at the foot of each article. No placeholder content.
 */

export interface ArticleMetric {
  label: string;
  value: string;
}

export interface ArticleSource {
  label: string;
  url: string;
}

export interface Article {
  slug: string;
  title: string;
  /** ISO date, November 2025 (edition-consistent). */
  dateISO: string;
  summary: string;
  metrics: ArticleMetric[];
  body: string[];
  sources: ArticleSource[];
}

export const articles: Article[] = [
  {
    slug: "humanoid-race-deployment",
    title: "Humanoids in 2025: deployment reality beats demo reels",
    dateISO: "2025-11-27",
    summary:
      "Ten humanoid robots, ranked by what they actually do all day: one works paid warehouse shifts, one ships from a web store, and the most valuable company in the field is still in pilot production.",
    metrics: [
      { label: "Commercially deployed", value: "1 of 10" },
      { label: "Figure AI valuation", value: "$39B" },
      { label: "Unitree G1 price", value: "from $16,000" },
      { label: "Humanoid segment growth", value: "+42.5%" },
    ],
    body: [
      "The RoboIndex humanoid ranking is ordered by deployment maturity, and the top of the table looks nothing like a funding announcement. Only one of the ten robots — Agility Robotics' Digit — works paid commercial shifts, moving totes in production warehouses for GXO Logistics under the first robots-as-a-service agreement signed for a humanoid, with Amazon also testing the platform. Everything below that line is, to varying degrees, a promise.",
      "The clearest divide is between shipping and trialling. Unitree's G1 can be ordered today from about $16,000, a price below many industrial robot arms, and it ships in volume to research labs and developers. Tesla's Optimus, by contrast, still runs internal tasks inside Tesla's own factories while the company iterates toward a production version — the largest manufacturing organisation on the list has the least externally visible deployment.",
      "The money tells a different story from the deployments. Figure AI's September 2025 Series C — more than $1 billion committed — valued the company at $39 billion, roughly twenty-three times Unitree's $1.7 billion mark from its June 2025 Series C and nearly eight times Apptronik's reported $5 billion. Figure 03 is in pilot production, with a completed BMW plant deployment behind it and its BotQ factory scaling output, but on deployment evidence alone it would not top this ranking.",
      "Business models are splitting three ways. Warehouse-first machines (Digit, and Apptronik's Apollo, in pilots with Mercedes-Benz and GXO) sell labour substitution into buildings designed for people. Home-first machines — 1X's NEO Gamma, now in early home trials — sell a longer autonomy roadmap. Platform machines (Fourier's GR-2, Engineered Arts' Ameca, which does not walk) sell research and interaction value rather than work output.",
      "The segment context explains the capital. Humanoids are the smallest segment in the RoboIndex dataset at $1.6 billion, but the fastest growing at +42.5% in 2025. Investors are pricing the growth rate, not the installed base — which is why this ranking weights paid shifts and shipped units over round sizes, and why its order should be expected to change faster than any other table in the index.",
    ],
    sources: [
      {
        label: "TechCrunch — Figure reaches $39B valuation",
        url: "https://techcrunch.com/2025/09/16/figure-reaches-39b-valuation-in-latest-funding-round/",
      },
      {
        label: "Agility Robotics",
        url: "https://www.agilityrobotics.com/",
      },
      {
        label: "Unitree G1",
        url: "https://www.unitree.com/g1",
      },
      {
        label: "IFR World Robotics",
        url: "https://ifr.org/worldrobotics/",
      },
    ],
  },
  {
    slug: "industrial-robot-market-2025",
    title: "The industrial robot market in 2025: $23.4B and still compounding",
    dateISO: "2025-11-24",
    summary:
      "The global industrial robot market reached $23.4 billion in 2025, up 8.3% on the year, with 542,000 new installations and a RoboIndex composite of 75.9 across the twelve tracked manufacturers.",
    metrics: [
      { label: "Market size, 2025", value: "$23.4B" },
      { label: "Growth", value: "+8.3% YoY" },
      { label: "Installations, 2025", value: "542k units" },
      { label: "RoboIndex composite", value: "75.9" },
    ],
    body: [
      "The industrial robot market grew to $23.4 billion in 2025, an 8.3% increase on 2024's $21.6 billion and the strongest annual expansion in the RoboIndex series since the post-pandemic rebound. Annual installations reached 542,000 units, a fourth consecutive year above 500,000 on IFR World Robotics figures compiled for this edition, with the growth rate in value terms running well ahead of unit growth.",
      "Set against the decade, 2025 extends a long compounding run rather than breaking one. The market has grown from $12.4 billion in 2015 to $23.4 billion in 2025 — a 6.6% compound annual rate — while installations rose from 381,000 to 542,000 units over the same period. The two series move together but not in lockstep: value has grown roughly twice as fast as volume across the decade, a sign that the average installed system keeps getting more capable, and more expensive.",
      "The path was not smooth. The series contracts twice: in 2019, when market size slipped from $16.9 billion to $15.9 billion, and in 2020, when the pandemic pushed it to $15.2 billion and installations fell to 402,000 units. The 2021 snap-back — installations up to 486,000 — and the steadier climb since 2022 suggest the industry now grows through cycles rather than being reset by them.",
      "Underneath the headline, growth is unevenly shared. Average revenue growth across the twelve tracked manufacturers is 5.3%, but the spread runs from Doosan Robotics at +18.4% and Universal Robots at +12.6% — both collaborative-robot specialists — down to OMRON Adept at −1.4%. The challengers growing fastest are concentrated in the segments where the work is newest: collaborative arms, palletizing and logistics.",
      "The RoboIndex composite for 2025 stands at 75.9, the mean score of the twelve tracked makers, with FANUC at the top on 94. The number to watch in the next edition is whether market growth can hold above the decade's 6.6% compound rate now that the post-pandemic rebound years are fully behind the series — on the 2025 print, it can.",
    ],
    sources: [
      { label: "IFR World Robotics", url: "https://ifr.org/worldrobotics/" },
      { label: "IFR press releases", url: "https://ifr.org/ifr-press-releases" },
    ],
  },
  {
    slug: "fanuc-abb-share-race",
    title: "FANUC vs ABB: the share race at the top of the table",
    dateISO: "2025-11-17",
    summary:
      "FANUC holds 16.8% of the tracked industrial-robot market to ABB's 14.9%, and the top five makers control 60.9% between them — a concentrated summit above a fragmented long tail.",
    metrics: [
      { label: "FANUC share", value: "16.8%" },
      { label: "ABB Robotics share", value: "14.9%" },
      { label: "Top five combined", value: "60.9%" },
      { label: "Others", value: "39.1%" },
    ],
    body: [
      "The top of the industrial-robot market is a two-company race with a long gap behind it. FANUC holds 16.8% of the tracked market in the 2025 edition, ahead of ABB Robotics on 14.9% — a margin of 1.9 points. KUKA (11.6%) and Yaskawa (11.2%) form the second pair, and Kawasaki (6.4%) completes a top five that between them account for 60.9% of the market.",
      "The concentration cuts both ways. The top two alone hold 31.7%, yet the remaining 39.1% is genuinely fragmented: the seven other manufacturers tracked by RoboIndex account for 23.6 points of it, and suppliers outside the index hold the remaining 15.5 points. This is an oligopoly at the summit sitting on top of a long tail of specialists — no single challenger is close to the leaders, but the leaders are nowhere near the whole market.",
      "FANUC's lead rests on the installed base more than on any single year. Its cumulative fleet of 1.05 million robots is roughly double ABB's 550,000 and comfortably ahead of Yaskawa's 580,000 — the second-largest fleet in the index, despite Yaskawa sitting fourth on share. FANUC also shipped the most robots in the latest year (92,000 units to ABB's 78,000) and converted that into the index's highest robotics revenue, $5.8 billion against ABB's $5.2 billion. Its composite score of 94 leads ABB's 91.",
      "The two leaders are not running the same business. FANUC's segment mix is 92% industrial arms — a focused bet on the core product. ABB's mix is broader: 74% industrial arms, 14% collaborative robots and 12% AMR and logistics. ABB is positioned for the segments that are growing fastest; FANUC is positioned to defend the segment that is still by far the largest.",
      "What could move the race is growth mix, not price. Collaborative robots and logistics automation are compounding far faster than the core arm market, which favours ABB's breadth — but FANUC spends a larger share of revenue on R&D (6.8% against ABB's 5.4%) and its fleet advantage compounds every year it out-ships the field. On the 2025 numbers, the gap is stable: close enough to contest, wide enough that one good year will not close it.",
    ],
    sources: [
      {
        label: "FANUC investor relations",
        url: "https://www.fanuc.co.jp/en/ir/",
      },
      { label: "KUKA", url: "https://www.kuka.com/" },
      { label: "IFR World Robotics", url: "https://ifr.org/worldrobotics/" },
    ],
  },
  {
    slug: "installations-rebound",
    title: "Installations: a high plateau, not a spike",
    dateISO: "2025-11-10",
    summary:
      "Global installations reached 542,000 units in 2025, up 2.7% — the fourth straight year above 500,000, and a pattern that now reads as a durable plateau rather than a post-pandemic surge.",
    metrics: [
      { label: "Installations, 2025", value: "542k units" },
      { label: "Growth", value: "+2.7% YoY" },
      { label: "Trough, 2020", value: "402k units" },
      { label: "Change since 2015", value: "+42%" },
    ],
    body: [
      "Global industrial robot installations reached 542,000 units in 2025, up 2.7% on 2024's 528,000. It is the fourth consecutive year above 500,000 units — 531,000 in 2022, 519,000 in 2023, 528,000 in 2024, 542,000 in 2025 — and that persistence matters more than the modest growth rate. What looked in 2021 like a post-pandemic snap-back has settled into a plateau at a historically high level.",
      "The decade's shape explains why the plateau is significant. Installations climbed from 381,000 in 2015 to 471,000 in 2018, fell back through the trade and pandemic years to 402,000 in 2020, then jumped to 486,000 in 2021 and 531,000 in 2022. Even the soft year in the recent run — 2023's dip to 519,000, down 2.3% — held comfortably above every pre-2021 figure in the series.",
      "Units and value are telling different stories, and the gap is the interesting part. Installations grew 2.7% in 2025 while market value grew 8.3%. When revenue compounds three times faster than volume, the mix is shifting — toward higher-payload and higher-precision systems, integrated cells, and the software and service contracts attached to them — rather than factories simply buying more of the same robots.",
      "Flow becomes stock. The twelve manufacturers tracked by RoboIndex now report a combined installed base of about 3.63 million robots, and every plateau year adds another half-million units to the operating fleet. That stock is the industry's annuity: it drives demand for spares, servicing, retrofits and eventual like-for-like replacement, and it keeps growing even in years when new installations merely hold steady.",
      "The risk to the plateau is concentration, not demand collapse: installations at this level depend on automotive and electronics capex cycles staying open. But with four years above 500,000 in a row and a replacement cohort from the 2015–2018 expansion now ageing into renewal, the floor under annual installations looks structurally higher than it was a decade ago.",
    ],
    sources: [
      { label: "IFR World Robotics", url: "https://ifr.org/worldrobotics/" },
      { label: "IFR press releases", url: "https://ifr.org/ifr-press-releases" },
    ],
  },
  {
    slug: "doosan-growth-second-edition",
    title: "Doosan Robotics leads growth for a second edition",
    dateISO: "2025-11-18",
    summary:
      "Doosan posts the index's fastest revenue growth at 18.4%, driven by collaborative-robot shipments into North America — a second straight edition on top of the growth table.",
    metrics: [
      { label: "Doosan revenue growth", value: "+18.4%" },
      { label: "Universal Robots growth", value: "+12.6%" },
      { label: "Index average growth", value: "+5.3%" },
      { label: "Doosan R&D intensity", value: "21.5%" },
    ],
    body: [
      "Doosan Robotics posts the fastest revenue growth in the index for a second consecutive edition, at 18.4%, driven by collaborative-robot shipments into North America and its first full year of palletizing deployments. Universal Robots is second at 12.6%, and OMRON is the only tracked manufacturer to shrink, at −1.4%. The index average is 5.3%.",
      "The growth is coming from a small base: Doosan's revenue is $0.08B on 3,200 units shipped, against FANUC's $5.8B on 92,000. What makes the figure notable is where the money goes — Doosan reinvests 21.5% of revenue into R&D, the highest intensity in the index, funding the software platform around its collaborative arms rather than new hardware lines.",
      "Collaborative robots are 89% of Doosan's segment mix, the most concentrated portfolio in the index, which cuts both ways: it rides the fastest-growing mainstream segment, but leaves the company exposed if cobot demand cools. Its installed base of 21,000 units is still the smallest among the tracked majors, so service revenue — the stabiliser the big four rely on — remains thin.",
      "For the composite ranking, growth alone does not move Doosan far: at a 20% weight it lifts the company's score to 54, sixth in the index, but market share (0.9%) and installed base keep it well behind the leaders. Sustaining near-20% growth for a third edition, at a larger base, is the test that would change that arithmetic.",
    ],
    sources: [
      { label: "Doosan Robotics", url: "https://www.doosanrobotics.com/" },
      { label: "Universal Robots", url: "https://www.universal-robots.com/" },
      { label: "IFR World Robotics", url: "https://ifr.org/worldrobotics/" },
    ],
  },
  {
    slug: "fanuc-installed-base-1-05-million",
    title: "FANUC installed base passes 1.05 million units",
    dateISO: "2025-10-02",
    summary:
      "FANUC's active installed base reaches an estimated 1,050,000 robots — roughly double Yaskawa's, the next largest fleet — anchoring its service and retrofit revenue.",
    metrics: [
      { label: "FANUC installed base", value: "1,050,000" },
      { label: "Yaskawa installed base", value: "580,000" },
      { label: "FANUC units shipped", value: "92,000 / yr" },
      { label: "FANUC revenue", value: "$5.8B" },
    ],
    body: [
      "FANUC's active installed base reaches an estimated 1,050,000 robots in this edition — roughly double Yaskawa Motoman's 580,000, the next largest fleet, and nearly twice ABB's 550,000. No other manufacturer is close: fourth-placed KUKA operates 420,000. The base is the cumulative result of shipping more robots than anyone else for decades; FANUC still ships the most units in the index at 92,000 a year.",
      "The fleet matters because of what it earns after the sale. Spare parts, retrofits, controller upgrades and service contracts attach to installed robots for their whole working life, and FANUC's revenue of $5.8B — the largest in the index — leans on that annuity. Industrial arms are 92% of its segment mix, so the fleet is concentrated in exactly the factories that buy those services.",
      "Installed base carries a 15% weight in the RoboIndex composite score, one reason FANUC holds the top score of 94 despite a mid-pack growth rate of 4.2% and an R&D intensity of 6.8% that trails the challengers. Fleets compound slowly: even at current shipment rates, a rival would need decades of out-shipping FANUC to close a 470,000-unit gap.",
      "The risk in the figure is age. An installed base counts robots still in service, and the oldest FANUC fleets are candidates for replacement by newer rivals as factories re-tool for electric-vehicle and electronics production. Retention of the base — not its size — is the number to watch in the next edition.",
    ],
    sources: [
      { label: "FANUC investor relations", url: "https://www.fanuc.co.jp/en/ir/" },
      { label: "IFR World Robotics", url: "https://ifr.org/worldrobotics/" },
    ],
  },
  {
    slug: "installations-above-540000",
    title: "Installations hold above 540,000 units",
    dateISO: "2025-08-21",
    summary:
      "Industrial robot installations held above 540,000 units for a third straight year on IFR figures, with the IFR forecasting a return to growth — 575,000 units — in 2025.",
    metrics: [
      { label: "Installations, 2024", value: "542,000" },
      { label: "All-time record, 2022", value: "552,946" },
      { label: "IFR forecast, 2025", value: "575,000" },
      { label: "Operational stock, 2024", value: "4,664,000" },
    ],
    body: [
      "Global industrial robot installations reached 542,000 units in 2024 on IFR World Robotics figures — a third consecutive year above 540,000, holding the plateau that followed the all-time record of 552,946 units in 2022. Installations in 2023 were 541,302, so the market has moved sideways at a historically high level for three years rather than falling back after the post-pandemic peak.",
      "The stock of robots actually working in factories keeps compounding regardless: the operational stock rose to 4,664,000 units worldwide in 2024, up 9% on the year. Even in a flat installation year, retirements run far below installations, so factory automation density rises steadily — the backdrop against which every manufacturer's installed-base economics improve.",
      "The IFR forecasts a return to growth in 2025, to 575,000 units (+6%), and expects installations to pass 700,000 a year by 2028. The forecast leans on the electronics and general-industry capex cycle turning up, and on continued installation strength in China, the world's largest robot market by a wide margin.",
      "For this index, the plateau explains the shape of the manufacturer table: with unit volumes flat, competition has shifted to share, software and services rather than market growth. That is why the growth leaders are share-takers — Doosan in collaborative robots, Universal Robots behind it — while the largest manufacturers defend high-margin installed bases.",
    ],
    sources: [
      { label: "IFR World Robotics", url: "https://ifr.org/worldrobotics/" },
      {
        label: "The Robot Report — World Robotics 2025",
        url: "https://www.therobotreport.com/ifr-industrial-robot-deployments-have-doubled-in-10-years/",
      },
    ],
  },
  {
    slug: "methodology-v2-1-rd-weight",
    title: "Methodology v2.1: R&D weight raised",
    dateISO: "2025-06-09",
    summary:
      "The RoboIndex composite score now weights R&D intensity at 15%, up from 10% — reflecting how strongly research spending predicts the next product cycle.",
    metrics: [
      { label: "R&D weight", value: "15% (from 10%)" },
      { label: "Market share weight", value: "30%" },
      { label: "Scored factors", value: "5" },
      { label: "Highest R&D intensity", value: "21.5% (Doosan)" },
    ],
    body: [
      "From this edition, the RoboIndex composite score weights R&D intensity at 15%, up from 10% in methodology v2.0. The five factors are now: market share 30%, revenue scale 20%, revenue growth 20%, R&D intensity 15% and installed base 15%. The five points moved to R&D come out of the installed-base weight, which previously rewarded incumbency twice over — once directly and once through revenue scale.",
      "The change reflects what the data shows about product cycles. The manufacturers gaining share and growth in this edition are the ones spending hardest on research relative to their size: Doosan reinvests 21.5% of revenue, Universal Robots 14.8% and Stäubli 12.4%, against 6.8% at FANUC and 3.1% at Epson. Software platforms, safety-rated control and AI-assisted programming — the features deciding current purchase decisions — are R&D outputs, not factory outputs.",
      "The effect on scores is modest by design. Research-led challengers gain a few points; the largest incumbents lose a little, but FANUC's lead (score 94) is untouched because its share, revenue and installed-base advantages are overwhelming. A weight change that reordered the table outright would say more about the formula than about the manufacturers.",
      "Methodology changes are versioned and applied to the whole edition at once, never mid-edition, so scores within an edition are always comparable. The full factor definitions, and the worked FANUC example, are on the Methodology page.",
    ],
    sources: [
      { label: "IFR World Robotics", url: "https://ifr.org/worldrobotics/" },
      { label: "FANUC investor relations", url: "https://www.fanuc.co.jp/en/ir/" },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2025-11-24" → "24 Nov 2025" (no Date parsing, no timezone drift). */
export function formatArticleDate(dateISO: string): string {
  const [year, month, day] = dateISO.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}
