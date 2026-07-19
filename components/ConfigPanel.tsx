"use client";

import { PodConfig } from "@/lib/types";

const COLOR_PRESETS = ["#4FE3D0", "#F2A93B", "#F2545B", "#8B7CF6", "#E7EAED", "#FF5A1F"];

const PACKAGING_OPTIONS: { value: PodConfig["packaging"]; label: string; note: string }[] = [
  { value: "poly", label: "Poly mailer", note: "Lightest, lowest cost" },
  { value: "mailer", label: "Padded mailer", note: "Small goods, soft protection" },
  { value: "kraft-box", label: "Kraft box", note: "Branded unboxing moment" },
  { value: "rigid-box", label: "Rigid box", note: "Premium, gift-tier" },
];

const INSERT_OPTIONS = [
  { value: "thank-you", label: "Thank-you card" },
  { value: "sample", label: "Product sample" },
  { value: "discount", label: "Promo / discount card" },
  { value: "tissue", label: "Branded tissue" },
  { value: "personalized", label: "Personalized note" },
];

const SPECIALIZATIONS = [
  { value: "fragile", label: "Fragile handling" },
  { value: "apparel", label: "Apparel folding" },
  { value: "cold-pack", label: "Cold pack / perishable" },
  { value: "gift-wrap", label: "Gift wrap" },
  { value: "personalization", label: "Personalization" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-4 mt-5 first:mt-0 first:border-t-0 first:pt-0">
      <h3 className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-dim mb-3">
        <span className="w-1.5 h-1.5 bg-cyan/60" />
        {title}
      </h3>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-2.5 py-1.5 text-xs font-mono rounded-none border transition-colors ${
        active
          ? "bg-cyan/10 text-cyan border-cyan shadow-glowsm"
          : "bg-transparent text-dim border-line hover:border-linebright hover:text-mist"
      }`}
    >
      {children}
    </button>
  );
}

export default function ConfigPanel({
  config,
  update,
}: {
  config: PodConfig;
  update: (patch: Partial<PodConfig>) => void;
}) {
  const toggleFrom = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  return (
    <div className="bg-panel border border-line p-5">
      <Section title="BRAND IDENTITY">
        <label className="block text-xs font-mono text-dim mb-1.5" htmlFor="brandName">
          Brand name
        </label>
        <input
          id="brandName"
          value={config.brandName}
          onChange={(e) => update({ brandName: e.target.value })}
          className="w-full bg-raised border border-line px-3 py-2 text-sm mb-4 text-mist placeholder:text-dim focus:border-cyan outline-none"
          placeholder="Your brand name"
        />

        <label className="block text-xs font-mono text-dim mb-1.5">Pod accent color</label>
        <div className="flex items-center gap-2 flex-wrap">
          {COLOR_PRESETS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Use ${c}`}
              onClick={() => update({ brandColor: c })}
              className={`w-7 h-7 border-2 ${
                config.brandColor === c ? "border-mist" : "border-transparent"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
          <input
            type="color"
            value={config.brandColor}
            onChange={(e) => update({ brandColor: e.target.value })}
            className="w-7 h-7 border border-line cursor-pointer bg-transparent"
            aria-label="Custom color"
          />
        </div>
      </Section>

      <Section title="PACKAGING">
        <div className="grid grid-cols-2 gap-2">
          {PACKAGING_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => update({ packaging: opt.value })}
              aria-pressed={config.packaging === opt.value}
              className={`text-left p-2.5 border text-xs font-mono ${
                config.packaging === opt.value
                  ? "border-cyan bg-cyan/10 text-cyan shadow-glowsm"
                  : "border-line text-dim hover:border-linebright hover:text-mist"
              }`}
            >
              <div className="font-medium">{opt.label}</div>
              <div className={config.packaging === opt.value ? "text-cyan/70" : "text-dim/80"}>
                {opt.note}
              </div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="INSERTS">
        <div className="flex flex-wrap gap-2">
          {INSERT_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              active={config.inserts.includes(opt.value)}
              onClick={() => update({ inserts: toggleFrom(config.inserts, opt.value) })}
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="FULFILLMENT SLA">
        <div className="flex gap-2">
          {(["standard", "expedited", "same-day"] as const).map((v) => (
            <Chip key={v} active={config.slaSpeed === v} onClick={() => update({ slaSpeed: v })}>
              {v.replace("-", " ")}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="KITTING COMPLEXITY">
        <div className="flex gap-2 flex-wrap">
          {(["single-sku", "multi-sku", "custom-bundle"] as const).map((v) => (
            <Chip key={v} active={config.kitting === v} onClick={() => update({ kitting: v })}>
              {v.replace("-", " ")}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="QC LEVEL">
        <div className="flex gap-2 flex-wrap">
          {(["spot-check", "full-check", "photo-proof"] as const).map((v) => (
            <Chip key={v} active={config.qcLevel === v} onClick={() => update({ qcLevel: v })}>
              {v.replace("-", " ")}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="PICK PATH">
        <div className="flex gap-2 flex-wrap">
          {(["linear", "zone", "batch"] as const).map((v) => (
            <Chip key={v} active={config.pickPath === v} onClick={() => update({ pickPath: v })}>
              {v}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="POD SIZE">
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={1}
            max={8}
            value={config.podSize}
            onChange={(e) => update({ podSize: Number(e.target.value) })}
            className="w-full accent-cyan"
          />
          <span className="font-mono text-sm w-16 text-right text-cyan">{config.podSize} ppl</span>
        </div>
      </Section>

      <Section title="SPECIALIZATIONS">
        <div className="flex flex-wrap gap-2">
          {SPECIALIZATIONS.map((opt) => (
            <Chip
              key={opt.value}
              active={config.specializations.includes(opt.value)}
              onClick={() =>
                update({ specializations: toggleFrom(config.specializations, opt.value) })
              }
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </Section>
    </div>
  );
}
