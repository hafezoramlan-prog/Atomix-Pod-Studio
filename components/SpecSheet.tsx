"use client";

import { PodConfig } from "@/lib/types";
import { computeMetrics } from "@/lib/calculations";

export default function SpecSheet({ config }: { config: PodConfig }) {
  const metrics = computeMetrics(config);
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const handleExport = () => {
    const lines = [
      `POD SPEC SHEET — ${metrics.manifestId}`,
      `Generated ${today}`,
      "",
      `Brand: ${config.brandName}`,
      `Accent color: ${config.brandColor}`,
      `Packaging: ${config.packaging}`,
      `Inserts: ${config.inserts.join(", ") || "none"}`,
      `SLA: ${config.slaSpeed}`,
      `Kitting: ${config.kitting}`,
      `QC level: ${config.qcLevel}`,
      `Pick path: ${config.pickPath}`,
      `Pod size: ${config.podSize}`,
      `Specializations: ${config.specializations.join(", ") || "none"}`,
      "",
      `Est. throughput: ${metrics.throughputPerHour} units/hr`,
      `Est. cost per order: $${metrics.costPerOrder.toFixed(2)}`,
      `SLA target: ${metrics.slaTargetHours}h dock-to-dispatch`,
      `Modeled QC accuracy: ${metrics.qcAccuracy}%`,
      "",
      "Illustrative model for demonstration purposes only.",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${metrics.manifestId}-spec.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="brackets bg-panel border border-line p-5 sm:p-6 font-mono text-xs">
      <div className="flex items-start justify-between flex-wrap gap-3 border-b border-dashed border-line pb-3 mb-4">
        <div>
          <div className="text-[10px] tracking-[0.2em] text-dim">POD SPEC SHEET</div>
          <div className="text-base font-display font-semibold tracking-wide text-cyan">
            {metrics.manifestId}
          </div>
        </div>
        <div className="text-right text-dim">
          <div>{today}</div>
          <button
            onClick={handleExport}
            className="mt-1 inline-flex items-center gap-1 border border-cyan/60 px-2.5 py-1 text-cyan hover:bg-cyan/10 hover:shadow-glowsm transition-colors"
          >
            Export spec ↓
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-4">
        <Row label="Brand" value={config.brandName || "—"} />
        <Row label="Packaging" value={config.packaging.replace("-", " ")} />
        <Row label="Inserts" value={config.inserts.length ? config.inserts.join(", ") : "none"} />
        <Row label="SLA" value={config.slaSpeed.replace("-", " ")} />
        <Row label="Kitting" value={config.kitting.replace("-", " ")} />
        <Row label="QC level" value={config.qcLevel.replace("-", " ")} />
        <Row label="Pick path" value={config.pickPath} />
        <Row label="Pod size" value={`${config.podSize} people`} />
        <Row
          label="Specializations"
          value={config.specializations.length ? config.specializations.join(", ") : "none"}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-dashed border-line pt-4">
        <Metric label="Throughput" value={`${metrics.throughputPerHour}`} unit="units/hr" />
        <Metric label="Cost / order" value={`$${metrics.costPerOrder.toFixed(2)}`} unit="modeled" />
        <Metric label="SLA target" value={`${metrics.slaTargetHours}h`} unit="dock-to-dispatch" />
        <Metric label="QC accuracy" value={`${metrics.qcAccuracy}%`} unit="modeled" />
      </div>

      <p className="text-[10px] text-dim/70 mt-4">
        Illustrative model for demonstration purposes — not measured Atomix production data.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-line/60 py-1">
      <span className="text-dim">{label}</span>
      <span className="text-mist capitalize">{value}</span>
    </div>
  );
}

function Metric({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div>
      <div className="text-dim text-[10px] tracking-wide">{label}</div>
      <div className="text-lg text-cyan font-display font-semibold">{value}</div>
      <div className="text-dim/70 text-[10px]">{unit}</div>
    </div>
  );
}
