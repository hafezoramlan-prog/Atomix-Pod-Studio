"use client";

import { PodConfig } from "@/lib/types";

const ZONES = [
  { key: "store", label: "STORE", x: 30 },
  { key: "pick", label: "PICK", x: 210 },
  { key: "pack", label: "PACK", x: 400 },
  { key: "qc", label: "QC", x: 570 },
  { key: "out", label: "OUTBOUND", x: 680 },
];

function routePath(pickPath: PodConfig["pickPath"]) {
  switch (pickPath) {
    case "linear":
      return "M 70 260 L 250 260 L 440 260 L 610 260 L 720 260";
    case "zone":
      return "M 70 260 L 230 190 L 260 320 L 300 220 L 440 260 L 610 260 L 720 260";
    case "batch":
      return "M 70 260 L 240 200 L 280 320 L 240 260 L 300 260 L 440 260 L 610 260 L 720 260";
  }
}

function packagingShape(config: PodConfig) {
  const { packaging, brandColor } = config;
  const common = { x: 415, y: 235, width: 60, height: 44 };
  if (packaging === "poly") {
    return (
      <rect
        {...common}
        fill={brandColor}
        fillOpacity={0.15}
        stroke={brandColor}
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />
    );
  }
  if (packaging === "mailer") {
    return <rect {...common} height={26} y={247} fill={brandColor} fillOpacity={0.9} />;
  }
  if (packaging === "rigid-box") {
    return (
      <g>
        <rect {...common} fill={brandColor} fillOpacity={0.85} stroke={brandColor} strokeWidth={1} />
        <rect x={415} y={235} width={60} height={9} fill="#000" fillOpacity={0.3} />
      </g>
    );
  }
  return (
    <g>
      <rect {...common} fill="#3A322A" stroke={brandColor} strokeWidth={1} strokeOpacity={0.6} />
      <rect x={415} y={235} width={60} height={44} fill={brandColor} fillOpacity={0.25} />
      <line x1={415} y1={257} x2={475} y2={257} stroke={brandColor} strokeOpacity={0.6} strokeWidth={1} />
    </g>
  );
}

const INSERT_LABELS: Record<string, string> = {
  "thank-you": "TY CARD",
  sample: "SAMPLE",
  discount: "PROMO",
  tissue: "TISSUE",
  personalized: "PERS.",
};

export default function PodBlueprint({ config }: { config: PodConfig }) {
  const workers = Math.max(1, Math.min(config.podSize, 8));
  const workerPositions = Array.from({ length: workers }).map((_, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    return { x: 195 + col * 26, y: 140 + row * 26 };
  });

  return (
    <div className="brackets relative w-full overflow-hidden border border-line bg-panel">
      <div className="absolute inset-0 bg-blueprint bg-grid opacity-80" aria-hidden />
      <div className="absolute top-2 right-3 z-10 font-mono text-[9px] tracking-[0.15em] text-dim">
        LIVE
      </div>
      <svg
        viewBox="0 0 800 420"
        className="relative w-full h-auto font-mono"
        role="img"
        aria-label="Pod floor plan blueprint"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#4FE3D0" />
          </marker>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {ZONES.map((z) => (
          <g key={z.key}>
            <rect
              x={z.x}
              y={90}
              width={z.key === "store" ? 150 : z.key === "out" ? 90 : 150}
              height={260}
              fill="none"
              stroke="#4FE3D0"
              strokeOpacity={0.15}
              strokeWidth={1}
              strokeDasharray="2 4"
            />
            <text x={z.x + 8} y={82} fill="#7A8390" fontSize="11" letterSpacing="1.5">
              {z.label}
            </text>
          </g>
        ))}

        {[0, 1, 2].map((i) => (
          <rect key={i} x={45} y={120 + i * 65} width={110} height={38} fill="none" stroke="#333B46" strokeWidth={1} />
        ))}

        {workerPositions.map((p, i) => (
          <g key={i}>
            <rect x={p.x - 6} y={p.y - 6} width={12} height={12} fill="none" stroke="#E7EAED" strokeWidth={1.2} />
            <circle cx={p.x} cy={p.y} r={2} fill="#E7EAED" />
          </g>
        ))}
        <text x={215} y={330} fontSize="10" fill="#7A8390">
          {workers} STATION{workers > 1 ? "S" : ""}
        </text>

        {packagingShape(config)}
        <text x={415} y={296} fontSize="9" fill="#7A8390">
          {config.packaging.replace("-", " ").toUpperCase()}
        </text>

        {config.inserts.slice(0, 4).map((ins, i) => (
          <g key={ins} transform={`translate(${415 + i * 40}, 200)`}>
            <rect width={34} height={16} fill="#12151A" stroke={config.brandColor} strokeWidth={1} />
            <text x={17} y={11} fontSize="7" textAnchor="middle" fill="#E7EAED">
              {INSERT_LABELS[ins] ?? ins.toUpperCase()}
            </text>
          </g>
        ))}

        <g transform="translate(600, 260)">
          <rect
            x={-20}
            y={-20}
            width={40}
            height={40}
            fill="#12151A"
            stroke="#4FE3D0"
            strokeWidth={1.5}
            transform="rotate(45)"
            filter="url(#glow)"
          />
          <text x={0} y={4} fontSize="8.5" textAnchor="middle" fill="#4FE3D0" fontWeight={600}>
            QC
          </text>
        </g>
        <text x={565} y={310} fontSize="9" fill="#7A8390">
          {config.qcLevel.replace("-", " ").toUpperCase()}
        </text>

        <rect x={690} y={230} width={60} height={60} fill="none" stroke="#333B46" strokeWidth={1} />
        <path d="M 700 260 L 740 260 M 728 248 L 742 260 L 728 272" stroke="#4FE3D0" strokeWidth={1.4} fill="none" opacity={0.7} />
        <text x={695} y={310} fontSize="9" fill="#7A8390">
          {config.slaSpeed.replace("-", " ").toUpperCase()}
        </text>

        <path
          d={routePath(config.pickPath)}
          fill="none"
          stroke="#4FE3D0"
          strokeWidth={2}
          className="route-flow"
          markerEnd="url(#arrow)"
          filter="url(#glow)"
        />

        <line x1={30} y1={370} x2={750} y2={370} stroke="#232830" strokeWidth={1} />
        <text x={370} y={390} fontSize="9" textAnchor="middle" fill="#7A8390" letterSpacing="1">
          POD LAYOUT — {config.pickPath.toUpperCase()} PICK PATH
        </text>
      </svg>
    </div>
  );
}
