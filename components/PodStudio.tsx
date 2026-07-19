"use client";

import { useState } from "react";
import { DEFAULT_CONFIG, PodConfig } from "@/lib/types";
import ConfigPanel from "./ConfigPanel";
import PodBlueprint from "./PodBlueprint";
import SpecSheet from "./SpecSheet";

export default function PodStudio() {
  const [config, setConfig] = useState<PodConfig>(DEFAULT_CONFIG);

  const update = (patch: Partial<PodConfig>) => setConfig((c) => ({ ...c, ...patch }));

  return (
    <div className="min-h-screen bg-void bg-blueprint bg-grid">
      <header className="border-b border-line bg-void/95 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 border border-cyan/50 flex items-center justify-center text-cyan text-xs font-display">
              ▲
            </div>
            <div>
              <div className="font-display text-sm tracking-[0.12em] leading-none text-mist">
                ATOMIX <span className="text-cyan">POD</span> STUDIO
              </div>
              <div className="text-[10px] font-mono text-dim mt-1 tracking-wide">
                brand-side configurator · virtual showroom
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-dim tracking-[0.1em]">
            <span className="w-1.5 h-1.5 rounded-full bg-ok status-dot" />
            SYSTEM ONLINE
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-6">
        <p className="font-mono text-[11px] tracking-[0.2em] text-cyan mb-3">
          {"// HOW THE POD MODEL WORKS"}
        </p>
        <h1 className="text-3xl sm:text-4xl leading-tight max-w-2xl font-display font-semibold text-mist">
          Every brand gets its own fulfillment pod — not a shared line.
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-dim leading-relaxed">
          Atomix runs fulfillment as dedicated pods: a small, cross-trained team assigned to one
          brand, with its own packaging, workflow, and SLA — instead of dropping every order into
          one generic warehouse line. This is a configurator built to show that model from the
          brand&apos;s side: adjust the controls, and watch the pod layout and spec sheet update
          in real time.
        </p>
      </section>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 grid lg:grid-cols-[340px_1fr] gap-6 items-start">
        <ConfigPanel config={config} update={update} />

        <div className="space-y-6">
          <PodBlueprint config={config} />
          <SpecSheet config={config} />
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 text-[11px] font-mono text-dim flex flex-wrap gap-x-6 gap-y-2 justify-between">
          <span>Concept, positioning &amp; build — Hafez Ramlan</span>
          <span>Modeled metrics are illustrative, built to demonstrate the pod model concept.</span>
        </div>
      </footer>
    </div>
  );
}
