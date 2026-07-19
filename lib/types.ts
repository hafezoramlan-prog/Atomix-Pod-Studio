export type PackagingStyle = "poly" | "mailer" | "kraft-box" | "rigid-box";
export type SlaSpeed = "standard" | "expedited" | "same-day";
export type Kitting = "single-sku" | "multi-sku" | "custom-bundle";
export type QcLevel = "spot-check" | "full-check" | "photo-proof";
export type PickPath = "linear" | "zone" | "batch";

export interface PodConfig {
  brandName: string;
  brandColor: string;
  packaging: PackagingStyle;
  inserts: string[];
  slaSpeed: SlaSpeed;
  kitting: Kitting;
  qcLevel: QcLevel;
  pickPath: PickPath;
  podSize: number;
  specializations: string[];
}

export const DEFAULT_CONFIG: PodConfig = {
  brandName: "Northfield Supply Co.",
  brandColor: "#FF5A1F",
  packaging: "kraft-box",
  inserts: ["thank-you", "sample"],
  slaSpeed: "expedited",
  kitting: "multi-sku",
  qcLevel: "full-check",
  pickPath: "zone",
  podSize: 4,
  specializations: ["fragile"],
};
