import type { Metadata } from "next";
import { HumanoidCard } from "@/components/HumanoidCard";
import { humanoids } from "@/data/humanoids";

export const metadata: Metadata = {
  title: "Humanoids — RoboIndex",
  description:
    "The RoboIndex humanoid ranking: ten humanoid robots ranked by deployment maturity, from Tesla Optimus and Figure 03 to Unitree's shipping G1 and Boston Dynamics' electric Atlas.",
};

export default function HumanoidsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
      <div className="min-w-0">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          The humanoid ranking
        </h2>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
          Ten humanoid robots ranked by deployment maturity — shipping
          products and paid pilots ahead of demo-stage platforms — spanning
          private startups, listed manufacturers and a big-tech subsidiary.
          Specs are the manufacturers&apos; published figures.
        </p>
      </div>

      <section
        aria-label="Ranked humanoid robots"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {humanoids.map((h) => (
          <HumanoidCard key={h.robotName} humanoid={h} />
        ))}
      </section>

      <p className="max-w-[68ch] text-xs leading-relaxed text-muted">
        Editorial ranking — deployment maturity, not a benchmark. Photos via
        Wikimedia Commons; robots without a freely licensed photo are shown
        with a placeholder panel.
      </p>
    </div>
  );
}
