import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { indexWeights } from "@/data/robotics";

export const metadata: Metadata = {
  title: "Methodology — RoboIndex",
  description:
    "How RoboIndex is compiled: sources, the composite index-score formula and weights, update cadence, and the limits of the dataset.",
};

const sources = [
  {
    name: "Manufacturer annual reports and segment disclosures",
    detail:
      "Revenue, R&D spend and headcount are taken from the robotics segment of each manufacturer's latest annual report or securities filing, converted to USD at the fiscal-year average rate.",
  },
  {
    name: "IFR World Robotics",
    detail:
      "Annual installation counts, operational stock and market totals are cross-checked against the International Federation of Robotics' World Robotics reports.",
  },
  {
    name: "Company production announcements",
    detail:
      "Installed-base milestones (for example, cumulative robots produced) are recorded from dated manufacturer announcements and marked as estimates where the manufacturer reports a range.",
  },
];

export default function MethodologyPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
      <div className="min-w-0">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          Methodology
        </h2>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
          RoboIndex is an editorial index, compiled once a year from published
          sources. This page states exactly what goes into the figures and how
          the composite score is calculated.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="min-w-0">
            <CardTitle>Sources</CardTitle>
            <CardDescription>Where each figure comes from.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-4">
            {sources.map((source) => (
              <li key={source.name} className="min-w-0">
                <h4 className="font-display text-sm font-bold tracking-tight break-words text-ink">
                  {source.name}
                </h4>
                <p className="mt-1 max-w-[68ch] text-sm leading-relaxed text-muted">
                  {source.detail}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-line pt-4">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">
              Source
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              <li>
                <a
                  href="https://ifr.org/worldrobotics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
                >
                  IFR World Robotics
                  <ArrowUpRight size={12} strokeWidth={1.75} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.fanuc.co.jp/en/ir/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
                >
                  FANUC investor relations
                  <ArrowUpRight size={12} strokeWidth={1.75} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.kuka.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
                >
                  KUKA
                  <ArrowUpRight size={12} strokeWidth={1.75} />
                </a>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="min-w-0">
            <CardTitle>Index score formula</CardTitle>
            <CardDescription>
              Each factor is normalised to a 0–100 scale across the tracked
              manufacturers, then weighted as follows (methodology v2.1).
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-muted">
                  <th scope="col" className="py-3 pr-4 font-medium whitespace-nowrap">Factor</th>
                  <th scope="col" className="py-3 text-right font-medium whitespace-nowrap">Weight</th>
                </tr>
              </thead>
              <tbody>
                {indexWeights.map((row) => (
                  <tr key={row.factor} className="border-b border-line last:border-b-0">
                    <td className="py-3 pr-4 whitespace-nowrap text-ink">{row.factor}</td>
                    <td className="py-3 text-right font-mono tabular-nums whitespace-nowrap text-ink">
                      {row.weight}%
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-3 pr-4 font-medium whitespace-nowrap text-ink">Total</td>
                  <td className="py-3 text-right font-mono font-semibold tabular-nums whitespace-nowrap text-ink">
                    100%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-muted">
            The composite published for each manufacturer is its weighted score.
            The headline RoboIndex composite on the overview page is the simple
            mean of the twelve tracked manufacturers.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="min-w-0">
            <CardTitle>Units by manufacturer chart</CardTitle>
            <CardDescription>
              How the homepage units chart (2020–2026) is built.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="flex max-w-[68ch] flex-col gap-3 text-sm leading-relaxed text-muted">
            <li>
              <span className="font-medium text-ink">Yearly totals</span> are
              IFR World Robotics industrial-robot installations: 384,000
              (2020), 517,385 (2021), 552,946 (2022), 541,302 (2023) and
              542,000 (2024) as published. The 2025 total of 575,000 is the
              IFR&apos;s published forecast; the 2026 total of 615,000 is a
              RoboIndex estimate interpolated on the IFR outlook of more than
              700,000 units a year by 2028.
            </li>
            <li>
              <span className="font-medium text-ink">Manufacturer split</span>{" "}
              applies the edition&apos;s market shares (FANUC 16.8%, ABB
              14.9%, KUKA 11.6%, Yaskawa 11.2%) uniformly to each year&apos;s
              total, so the chart agrees with the ranking tables. The site
              publishes no per-year share history.
            </li>
            <li>
              <span className="font-medium text-ink">Humanoid segments</span>{" "}
              are unit sales, not installations: Unitree&apos;s figures are
              the unit sales reported in its STAR Market IPO prospectus (5 in
              2023, 412 in 2024, 5,215 in 2025; the 2026 figure is the
              company&apos;s shipment target). Tesla/Figure is a combined
              pilot segment — no commercial shipments before 2024, estimated
              at 100 units in 2024, about 300 reported US shipments in 2025,
              and a RoboIndex estimate of 6,000 for 2026. Years with no
              defensible figure are counted inside Other. Other is the
              computed remainder of each year&apos;s total.
            </li>
          </ul>
          <div className="mt-6 border-t border-line pt-4">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">
              Source
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              <li>
                <a
                  href="https://ifr.org/worldrobotics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
                >
                  IFR World Robotics
                  <ArrowUpRight size={12} strokeWidth={1.75} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.therobotreport.com/ifr-industrial-robot-deployments-have-doubled-in-10-years/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
                >
                  The Robot Report — World Robotics 2025
                  <ArrowUpRight size={12} strokeWidth={1.75} />
                </a>
              </li>
              <li>
                <a
                  href="https://autonews.gasgoo.com/articles/news/unitree-robotics-ipo-reaches-key-milestone-2036052042919866369"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
                >
                  Gasgoo — Unitree IPO prospectus
                  <ArrowUpRight size={12} strokeWidth={1.75} />
                </a>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="p-4 sm:p-6">
        <h3 className="font-display text-base font-bold tracking-tight text-ink">
          Update cadence
        </h3>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
          The dataset is revised once a year, after the majority of tracked
          manufacturers have published annual results and the IFR has released
          its installation figures.
        </p>
      </Card>
    </div>
  );
}
