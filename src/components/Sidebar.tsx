"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { BookOpenText, Factory, LayoutDashboard, Layers } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/components/ui/card";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/manufacturers", label: "Manufacturers", icon: Factory },
  { href: "/segments", label: "Segments", icon: Layers },
  { href: "/methodology", label: "Methodology", icon: BookOpenText },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-4 pt-6 pb-6">
        <Logo size={36} />
        <div className="min-w-0">
          <p className="truncate font-display text-base font-bold tracking-tight text-ink">
            RoboIndex
          </p>
          <p className="truncate text-xs text-muted">Robotics intelligence</p>
        </div>
      </div>

      <nav aria-label="Primary" className="flex flex-col gap-1 px-3">
        {navItems.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200",
                active
                  ? "font-medium text-ink"
                  : "text-muted hover:bg-sage-soft hover:text-ink",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-sage-soft"
                  transition={{ type: "spring", stiffness: 350, damping: 26 }}
                />
              )}
              {active && (
                <motion.span
                  layoutId="sidebar-active-bar"
                  className="absolute top-1/2 left-0 h-5 w-0.5 -translate-y-1/2 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 350, damping: 26 }}
                />
              )}
              <Icon size={20} strokeWidth={1.75} className="relative z-10 shrink-0" />
              <span className="relative z-10 min-w-0 truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-4 pt-6 pb-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="min-w-0 truncate text-xs text-muted">Theme</span>
          <ThemeToggle />
        </div>
        <div className="border-t border-line pt-4">
          <p className="text-xs leading-relaxed text-muted">
            Figures compiled from manufacturer annual reports and IFR World
            Robotics estimates. Editorial snapshot, updated annually.
          </p>
          <Link
            href="/methodology"
            onClick={onNavigate}
            className="mt-2 inline-block text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
          >
            Read the methodology
          </Link>
        </div>
      </div>
    </div>
  );
}
