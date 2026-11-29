import type { Metadata } from "next";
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
          sources. This page states exactly what goes into the figures, how the
          composite score is calculated, and what the dataset does not claim.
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

      <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="p-4 sm:p-6">
          <h3 className="font-display text-base font-bold tracking-tight text-ink">
            Update cadence
          </h3>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
            The dataset is revised once a year, after the majority of tracked
            manufacturers have published annual results and the IFR has released
            its installation figures. Figures are not updated between editions,
            and the edition year is shown on every page.
          </p>
        </Card>
        <Card className="p-4 sm:p-6">
          <h3 className="font-display text-base font-bold tracking-tight text-ink">Disclaimer</h3>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
            RoboIndex is an editorial snapshot, not live market data. Segment
            mixes and some installed-base figures are estimates derived from
            partial disclosures. Nothing on this site is investment advice, and
            figures should be verified against the original filings before being
            cited in financial decisions.
          </p>
        </Card>
      </section>
    </div>
  );
}
