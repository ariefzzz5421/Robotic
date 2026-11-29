# RoboIndex — Top Robotics Intelligence & Official Manufacturer Analytics

RoboIndex is a web dashboard that ranks the world's top robotics manufacturers
and tracks the industrial robot market: revenue, shipments, installed base,
market share, growth, and a published composite index score.

**The dataset is an editorial snapshot (2025 edition), not live data.** Figures
are compiled from manufacturer annual reports and IFR World Robotics estimates.
See the in-app Methodology page for sources, the score formula, and the update
cadence.

## What's inside

- **Overview** — headline KPIs with animated counters, an interactive market
  chart (market size vs. annual installations, 3Y / 5Y / 7Y / ALL pill tabs),
  a Top 5 mini-ranking, segment shares, and dated index notes.
- **Manufacturers** — the full 12-company ranking table with search and a
  metric sort control (index score, revenue, shipments, market share, growth).
- **Manufacturer detail** — per-company facts, KPI grid, a 2019–2025 revenue
  chart, and an estimated revenue mix by segment.
- **Segments** — market size, growth, and share for seven robotics segments.
- **Methodology** — sources, index-score weights, cadence, and disclaimer.

Tracked manufacturers: FANUC, ABB Robotics, KUKA, Yaskawa Motoman, Universal
Robots, Mitsubishi Electric, Kawasaki Robotics, Epson Robots, Denso Robotics,
Stäubli Robotics, Doosan Robotics, and OMRON Adept. Official brand marks load
from Simple Icons; where no official mark exists, a Lucide icon badge is shown
instead — never a broken image.

## Tech stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- Motion (`motion/react`) for navigation indicators, tabs, drawer, and splash
- Anime.js for chart stroke-draw entrances and KPI counters
- Lucide icons throughout (stroke width 1.75, 16px inline / 20px standalone)
- Inter for UI text, IBM Plex Mono for all figures (tabular numerals)
- No database — the dataset is a static, deterministic module
  (`src/data/robotics.ts`)

## Design

An industrial intelligence terminal aesthetic: warm paper canvas (`#FAFAF8`),
white cards, hairline borders, and a single accent — safety orange `#E4572E` —
reserved for the primary chart series, the active navigation indicator, and
primary actions. The signature detail is the *index tape*: a telemetry strip of
headline figures in tabular mono under the header, divided by hairlines.

## Getting started

```bash
npm install
npm run dev     # development server
npm run build   # production build (all routes prerendered)
npm run start   # serve the production build
```

## Project layout

```
src/
  app/            Routes: overview, manufacturers (+ [slug]), segments,
                  methodology, not-found, favicon (icon.svg / apple-icon.svg)
  components/     Dashboard shell, sidebar, splash screen, index tape,
                  interactive SVG chart, counters, company marks, UI kit
  components/ui/  Card, Badge, Button, Select (hand-rolled, shadcn-style)
  data/           robotics.ts — the full static dataset and derived aggregates
```
