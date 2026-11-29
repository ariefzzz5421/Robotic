import { type HTMLAttributes } from "react";
import { cn } from "./card";

type BadgeTone = "neutral" | "accent" | "positive" | "negative" | "sage";

const badgeTones: Record<BadgeTone, string> = {
  neutral: "border-line bg-paper text-muted",
  accent: "border-accent/30 bg-accent-soft text-accent-hover",
  positive: "border-positive/30 bg-positive/10 text-positive",
  negative: "border-negative/30 bg-negative/10 text-negative",
  sage: "border-sage/30 bg-sage-soft text-ink",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-xs tabular-nums",
        badgeTones[tone],
        className,
      )}
      {...props}
    />
  );
}
