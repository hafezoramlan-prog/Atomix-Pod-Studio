# Atomix Pod Studio

A brand-side configurator for Atomix Logistics' **pod fulfillment model** — built as a portfolio
piece to demonstrate positioning, content, and front-end execution.

## What it is

Atomix runs fulfillment as dedicated "pods": a small, cross-trained team assigned to one brand,
with its own packaging, workflow, and SLA — instead of a shared warehouse line. This model was
never positioned externally before. This app puts a prospective brand partner in the driver's
seat: configure packaging, inserts, SLA, kitting, QC, pick path, pod size, and specializations,
and watch a live floor-plan blueprint and a generated spec sheet update in real time.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom warehouse/blueprint token system, no component library)
- Zero external runtime dependencies beyond Next/React — the pod blueprint is hand-built SVG,
  not a charting library

## Structure

```
app/                 App Router entry (layout, page, global styles)
components/
  PodStudio.tsx       page shell: hero copy + layout
  ConfigPanel.tsx      left-hand configurator (brand, packaging, workflow, staffing)
  PodBlueprint.tsx      live SVG floor-plan blueprint (the signature visual)
  SpecSheet.tsx          packing-slip styled output + export
lib/
  types.ts             PodConfig type + default config
  calculations.ts       illustrative throughput/cost/SLA model
```

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Push to GitHub, then import into Vercel — zero config needed (standard Next.js app).

## Design direction

Dark ops-center / command-console aesthetic — near-black background, cyan glow accents,
JetBrains Mono for headers and data, IBM Plex Sans for body copy. The pod blueprint and spec
sheet are framed with corner brackets and a glowing live route line, styled like a HUD readout
rather than a marketing page.

## Note on the numbers

Throughput, cost-per-order, and QC accuracy are an illustrative model built to make the
configurator feel real — not measured Atomix production data.
