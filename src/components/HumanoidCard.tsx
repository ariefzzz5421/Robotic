"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Bot } from "lucide-react";
import type { Humanoid } from "@/data/humanoids";
import { Badge } from "@/components/ui";
import { Card } from "@/components/ui/card";
import { CompanyLogo } from "@/components/CompanyLogo";

const typeTones: Record<Humanoid["companyType"], "accent" | "sage" | "neutral"> = {
  "Big Tech": "accent",
  Private: "sage",
  Public: "neutral",
};

/**
 * One ranked humanoid. Robots without a freely licensed photo — or
 * whose photo fails to load — render a designed fallback panel with
 * the Bot mark and the robot's initial; a broken image never shows.
 * The whole card links to the robot's detail page.
 */
export function HumanoidCard({ humanoid }: { humanoid: Humanoid }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = humanoid.imageUrl !== null && !imgFailed;
  const specs = [
    `Height ${humanoid.heightCm} cm`,
    ...(humanoid.weightKg !== null ? [`Weight ${humanoid.weightKg} kg`] : []),
  ];
  const valuationChip =
    humanoid.finance.kind === "valuation" &&
    humanoid.finance.label !== "Undisclosed"
      ? humanoid.finance.label
      : null;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 350, damping: 26 }}
      className="min-w-0"
    >
      <Link
        href={`/humanoids/${humanoid.slug}`}
        className="block h-full cursor-pointer"
        aria-label={`${humanoid.robotName} by ${humanoid.company} — view profile`}
      >
        <Card className="flex h-full flex-col overflow-hidden">
          <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-accent-soft">
            {showImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={humanoid.imageUrl ?? undefined}
                alt={`${humanoid.robotName} humanoid robot by ${humanoid.company}`}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-accent-soft via-sage-soft to-accent-soft"
              >
                <Bot size={56} strokeWidth={1.25} className="text-accent" />
                <span className="font-display text-5xl font-bold tracking-tight text-ink/25">
                  {humanoid.robotName.charAt(0)}
                </span>
              </div>
            )}
            <span className="absolute top-3 left-3 rounded-md bg-black/70 px-2 py-1 font-mono text-xs font-semibold tabular-nums text-white backdrop-blur">
              #{humanoid.rank}
            </span>
            <span className="absolute top-3 right-3">
              <Badge tone={typeTones[humanoid.companyType]}>{humanoid.companyType}</Badge>
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
            <h3 className="min-w-0 font-display text-xl font-bold tracking-tight break-words text-ink">
              {humanoid.robotName}
            </h3>
            <div className="mt-1.5 flex min-w-0 items-center gap-2">
              <CompanyLogo
                slug={humanoid.companyMarkSlug}
                name={humanoid.company}
                companyType={humanoid.companyType}
                size={22}
              />
              <p className="min-w-0 truncate text-sm text-muted">
                {humanoid.company} · {humanoid.country}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge tone="neutral">{humanoid.status}</Badge>
              {valuationChip && (
                <span className="inline-flex items-center rounded-md border border-line bg-paper px-2 py-1 font-mono text-[11px] font-medium tabular-nums text-muted">
                  Val. {valuationChip}
                </span>
              )}
            </div>

            <p className="mt-3 font-mono text-xs tabular-nums text-muted">
              {specs.join("  ·  ")}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-muted">{humanoid.note}</p>

            {humanoid.imageCredit && (
              <p className="mt-auto pt-4 text-[11px] leading-relaxed text-muted/80">
                {humanoid.imageCredit}
              </p>
            )}
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
