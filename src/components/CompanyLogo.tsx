"use client";

import { useState } from "react";
import { Building2, Rocket } from "lucide-react";
import type { CompanyType } from "@/data/humanoids";
import { cn } from "@/components/ui/card";

interface CompanyLogoProps {
  /** Simple Icons slug to attempt; null renders the fallback directly. */
  slug: string | null;
  name: string;
  companyType: CompanyType;
  size?: number;
  className?: string;
}

/**
 * Company logo from Simple Icons, mirroring CompanyMark's contract.
 * Most humanoid makers have no Simple Icons entry, so the mark is
 * expected to fall back: a Lucide badge (Rocket for private startups,
 * Building2 for listed and big-tech parents) — never a broken image.
 */
export function CompanyLogo({
  slug,
  name,
  companyType,
  size = 40,
  className,
}: CompanyLogoProps) {
  const [failed, setFailed] = useState(false);
  const FallbackIcon = companyType === "Private" ? Rocket : Building2;
  const showImage = slug !== null && !failed;
  const inner = Math.max(10, Math.round(size * 0.58));

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-paper",
        className,
      )}
      style={{ width: size, height: size }}
      title={name}
      aria-hidden="true"
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://cdn.simpleicons.org/${slug}`}
          alt=""
          width={inner}
          height={inner}
          loading="lazy"
          onError={() => setFailed(true)}
          className="object-contain"
        />
      ) : (
        <FallbackIcon
          size={Math.max(12, Math.round(size * 0.5))}
          strokeWidth={1.75}
          className="text-ink"
        />
      )}
    </span>
  );
}
