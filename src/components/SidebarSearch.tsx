"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { manufacturers } from "@/data/robotics";
import { CompanyMark } from "./CompanyMark";
import { cn } from "@/components/ui/card";

interface SidebarSearchProps {
  /** Called after a result is chosen — used to close the mobile drawer. */
  onNavigate?: () => void;
}

/**
 * Sidebar manufacturer search: filters the tracked manufacturers by
 * name or HQ country and jumps straight to the detail page.
 */
export function SidebarSearch({ onNavigate }: SidebarSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const trimmed = query.trim().toLowerCase();
  const results =
    trimmed.length === 0
      ? []
      : manufacturers
          .filter(
            (m) =>
              m.name.toLowerCase().includes(trimmed) ||
              m.country.toLowerCase().includes(trimmed),
          )
          .slice(0, 6);
  const showPanel = open && trimmed.length > 0;

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open ]);

  function select(slug: string) {
    setQuery("");
    setOpen(false);
    onNavigate?.();
    router.push(`/manufacturers/${slug}`);
  }

  return (
    <div ref={rootRef} className="relative px-3 pb-4">
      <label htmlFor="sidebar-search" className="sr-only">
        Search manufacturers
      </label>
      <Search
        size={16}
        strokeWidth={1.75}
        className="pointer-events-none absolute top-5 left-6 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        id="sidebar-search"
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        placeholder="Search manufacturers"
        autoComplete="off"
        className="h-10 w-full rounded-lg border border-line bg-paper pr-3 pl-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/40 focus:outline-none"
      />

      {showPanel && (
        <div className="absolute inset-x-3 top-full z-50 -mt-2 overflow-hidden rounded-xl border border-line bg-card shadow-lg">
          {results.length === 0 ? (
            <p className="px-3 py-2.5 text-sm text-muted">No manufacturers match</p>
          ) : (
            <ul className="max-h-72 overflow-y-auto py-1">
              {results.map((m) => (
                <li key={m.slug}>
                  <button
                    type="button"
                    onClick={() => select(m.slug)}
                    className={cn(
                      "flex w-full min-w-0 items-center gap-3 px-3 py-2 text-left",
                      "transition-colors duration-150 hover:bg-sage-soft",
                    )}
                  >
                    <CompanyMark manufacturer={m} size={28} />
                    <span className="min-w-0 flex-1 truncate text-sm text-ink">
                      {m.name}
                    </span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                      {m.country}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
