import type { Metadata } from "next";
import { ManufacturersTable } from "@/components/ManufacturersTable";

export const metadata: Metadata = {
  title: "Manufacturers — RoboIndex",
  description:
    "The RoboIndex ranking of the world's top robotics manufacturers: revenue, shipments, market share, growth and composite index score.",
};

export default function ManufacturersPage() {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="min-w-0">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          Manufacturer ranking
        </h2>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
          Twelve manufacturers tracked in the 2025 edition, ranked by the
          RoboIndex composite score by default. Revenue covers the robotics
          segment only; shipments are robots delivered in the latest fiscal
          year.
        </p>
      </div>
      <ManufacturersTable />
    </div>
  );
}
