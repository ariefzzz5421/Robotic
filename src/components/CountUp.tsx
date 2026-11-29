"use client";

import { useEffect, useRef } from "react";
import { animate } from "animejs";

interface CountUpProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

function formatValue(v: number, decimals: number) {
  return v.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Animated counter driven by animejs. Writes directly to the DOM node
 * to avoid re-rendering on every frame; the animation is reverted on
 * unmount.
 */
export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1200,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const state = { v: 0 };
    const animation = animate(state, {
      v: value,
      duration,
      ease: "outExpo",
      onUpdate: () => {
        node.textContent = `${prefix}${formatValue(state.v, decimals)}${suffix}`;
      },
      onComplete: () => {
        node.textContent = `${prefix}${formatValue(value, decimals)}${suffix}`;
      },
    });
    return () => {
      animation.revert();
    };
  }, [value, decimals, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}${formatValue(0, decimals)}${suffix}`}
    </span>
  );
}
