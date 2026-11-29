"use client";

import { useState } from "react";
import {
  Bot,
  Boxes,
  CircuitBoard,
  Cog,
  Cpu,
  Crosshair,
  Factory,
  Gauge,
  Layers,
  Settings,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Manufacturer } from "@/data/robotics";
import { cn } from "@/components/ui/card";

const fallbackIcons: Record<Manufacturer["fallbackIcon"], LucideIcon> = {
  Cpu,
  Bot,
  Cog,
  Factory,
  CircuitBoard,
  Zap,
  Boxes,
  Gauge,
  Wrench,
  Crosshair,
  Layers,
  Settings,
};

interface CompanyMarkProps {
  manufacturer: Manufacturer;
  size?: number;
  className?: string;
}

/**
 * Official brand mark from Simple Icons. If the mark is missing or
 * fails to load, it is replaced by a Lucide icon badge — a broken
 * image is never rendered.
 */
export function CompanyMark({ manufacturer, size = 40, className }: CompanyMarkProps) {
  const [failed, setFailed] = useState(false);
  const FallbackIcon = fallbackIcons[manufacturer.fallbackIcon];
  const showImage = manufacturer.logoSlug !== null && !failed;

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-paper",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://cdn.simpleicons.org/${manufacturer.logoSlug}`}
          alt=""
          width={size - 16}
          height={size - 16}
          loading="lazy"
          onError={() => setFailed(true)}
          className="object-contain"
        />
      ) : (
        <FallbackIcon size={20} strokeWidth={1.75} className="text-ink" />
      )}
    </span>
  );
}
