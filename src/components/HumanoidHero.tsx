"use client";

import { useState } from "react";
import { Bot } from "lucide-react";
import type { Humanoid } from "@/data/humanoids";

/**
 * Detail-page hero: the Commons photo when one exists (and loads),
 * otherwise the same designed fallback panel as the ranking card,
 * at a taller hero aspect. A broken image never shows.
 */
export function HumanoidHero({ humanoid }: { humanoid: Humanoid }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = humanoid.imageUrl !== null && !imgFailed;

  return (
    <figure className="min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-accent-soft sm:aspect-[16/9]">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={humanoid.imageUrl ?? undefined}
            alt={`${humanoid.robotName} humanoid robot by ${humanoid.company}`}
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent-soft via-sage-soft to-accent-soft"
          >
            <Bot size={72} strokeWidth={1.25} className="text-accent" />
            <span className="font-display text-6xl font-bold tracking-tight text-ink/25 sm:text-7xl">
              {humanoid.robotName.charAt(0)}
            </span>
            <span className="px-4 text-center text-xs text-muted">
              No freely licensed photo of {humanoid.robotName} is available
              yet.
            </span>
          </div>
        )}
      </div>
      {showImage && humanoid.imageCredit && (
        <figcaption className="mt-2 text-[11px] leading-relaxed text-muted/80">
          {humanoid.imageCredit}
        </figcaption>
      )}
    </figure>
  );
}
