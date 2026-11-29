"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SidebarNav } from "./Sidebar";
import { SplashScreen } from "./SplashScreen";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

function pageTitle(pathname: string): string {
  if (pathname === "/") return "Overview";
  if (pathname.startsWith("/manufacturers/")) return "Manufacturer detail";
  if (pathname.startsWith("/manufacturers")) return "Manufacturers";
  if (pathname.startsWith("/humanoids/")) return "Humanoid detail";
  if (pathname.startsWith("/humanoids")) return "Humanoids";
  if (pathname.startsWith("/articles/")) return "Article";
  if (pathname.startsWith("/segments")) return "Segments";
  if (pathname.startsWith("/methodology")) return "Methodology";
  return "RoboIndex";
}

/**
 * Dashboard frame: persistent left sidebar on desktop, slide-in drawer
 * under lg, and a top bar with the page title.
 */
export function DashboardShell({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-hidden">
      {/* Ambient glow behind the frame (body carries the paper colour) */}
      <div aria-hidden="true" className="ambient-glow" />
      <SplashScreen />

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-card lg:block">
        <SidebarNav />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-line bg-card lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:bg-sage-soft hover:text-ink"
              >
                <X size={20} strokeWidth={1.75} />
              </button>
              <SidebarNav onNavigate={() => setDrawerOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="relative flex w-full max-w-full min-w-0 flex-1 flex-col overflow-x-clip">
        <header className="sticky top-0 z-30 border-b border-line bg-paper">
          <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-ink transition-colors duration-200 hover:border-ink/40 lg:hidden"
            >
              <Menu size={20} strokeWidth={1.75} />
            </button>
            <span className="lg:hidden">
              <Logo size={28} />
            </span>
            <div className="min-w-0">
              <h1 className="truncate font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                {pageTitle(pathname)}
              </h1>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-3">
              <p className="hidden shrink-0 font-mono text-xs tabular-nums text-muted sm:block">
                RoboIndex — 2025 edition
              </p>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-line px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-xs font-semibold tracking-wider text-ink uppercase">
              Source
            </span>
            <a
              href="https://ifr.org/worldrobotics/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
            >
              IFR World Robotics
              <ArrowUpRight size={12} strokeWidth={1.75} />
            </a>
            <Link
              href="/methodology"
              className="text-xs font-medium text-accent-hover underline-offset-4 hover:underline"
            >
              Methodology
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
