interface BarItem {
  label: string;
  value: number;
  display: string;
  sub?: string;
}

interface BarListProps {
  items: BarItem[];
  /** Color of the bar track fill. Defaults to ink; accent reserved for a single lead series. */
  color?: string;
}

/**
 * Horizontal bar list for rankings and shares. Widths are relative to
 * the largest item; rendering is a plain div bar (no chart library).
 */
export function BarList({ items, color = "var(--color-ink)" }: BarListProps) {
  const max = Math.max(...items.map((i) => i.value), 0) || 1;
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item.label} className="min-w-0">
          <div className="mb-1 flex min-w-0 items-baseline justify-between gap-3">
            <span className="min-w-0 truncate text-sm text-ink">{item.label}</span>
            <span className="shrink-0 font-mono text-sm tabular-nums text-ink">
              {item.display}
              {item.sub ? (
                <span className="ml-2 text-xs text-muted">{item.sub}</span>
              ) : null}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-sage-soft">
            <div
              className="h-full rounded-full"
              style={{ width: `${(item.value / max) * 100}%`, backgroundColor: color }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
