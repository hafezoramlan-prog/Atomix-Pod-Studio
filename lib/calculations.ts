import { PodConfig } from "./types";

export interface PodMetrics {
  throughputPerHour: number;
  costPerOrder: number;
  slaTargetHours: number;
  qcAccuracy: number;
  manifestId: string;
}

// Illustrative model only — coefficients are directional, not measured Atomix data.
export function computeMetrics(config: PodConfig): PodMetrics {
  const baseUnitsPerWorker = 18;

  const pickPathMultiplier =
    config.pickPath === "linear" ? 0.9 : config.pickPath === "zone" ? 1.15 : 1.3;

  const kittingMultiplier =
    config.kitting === "single-sku" ? 1.2 : config.kitting === "multi-sku" ? 1.0 : 0.75;

  const qcMultiplier =
    config.qcLevel === "spot-check" ? 1.1 : config.qcLevel === "full-check" ? 0.95 : 0.85;

  const specializationDrag = 1 - config.specializations.length * 0.04;

  const throughputPerHour = Math.round(
    config.podSize *
      baseUnitsPerWorker *
      pickPathMultiplier *
      kittingMultiplier *
      qcMultiplier *
      Math.max(specializationDrag, 0.6)
  );

  const packagingCost =
    config.packaging === "poly" ? 0.6 : config.packaging === "mailer" ? 0.95 : config.packaging === "kraft-box" ? 1.4 : 1.9;

  const insertCost = config.inserts.length * 0.25;
  const laborFactor = config.podSize * 0.35;
  const qcCost = config.qcLevel === "photo-proof" ? 0.6 : config.qcLevel === "full-check" ? 0.35 : 0.15;

  const costPerOrder =
    Math.round((packagingCost + insertCost + qcCost + laborFactor / Math.max(throughputPerHour / config.podSize, 1)) * 100) /
    100;

  const slaTargetHours =
    config.slaSpeed === "same-day" ? 6 : config.slaSpeed === "expedited" ? 24 : 48;

  const qcAccuracy =
    config.qcLevel === "photo-proof" ? 99.6 : config.qcLevel === "full-check" ? 99.1 : 97.4;

  const manifestId = `POD-${config.brandName
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 4)
    .toUpperCase()
    .padEnd(4, "X")}-${String(config.podSize).padStart(2, "0")}${config.pickPath
    .slice(0, 1)
    .toUpperCase()}`;

  return { throughputPerHour, costPerOrder, slaTargetHours, qcAccuracy, manifestId };
}
