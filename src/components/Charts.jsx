import React from "react";
import { fmtK } from "../utils/format";

export function Divider({ T }) {
  return <div style={{ height: 1, background: T.border }} />;
}

export function Sparkline({ data, color }) {
  if (!data || data.length < 2) return null;
  const mn = Math.min(...data);
  const mx = Math.max(...data);
  const rng = mx - mn || 1;
  const W = 80, H = 28;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * W},${H - ((v - mn) / rng) * (H - 4) - 2}`)
    .join(" ");
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.5"
      />
    </svg>
  );
}

export function LineChart({ data, T }) {
  if (!data || data.length < 2) return null;
  const W = 520, H = 110, PAD = 36;
  const iw = W - PAD * 2;
  const ih = H - PAD;
  const max = Math.max(...data.map((d) => Math.max(d.income, d.expense))) || 1;
  const px = (i) => PAD + (i / (data.length - 1)) * iw;
  const py = (v) => H - PAD * 0.4 - (v / max) * ih;
  const ipts = data.map((d, i) => `${px(i)},${py(d.income)}`).join(" ");
  const epts = data.map((d, i) => `${px(i)},${py(d.expense)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ overflow: "visible" }}>
      {[0, 0.5, 1].map((t, i) => (
        <line
          key={i}
          x1={PAD} x2={W - PAD}
          y1={py(max * t)} y2={py(max * t)}
          stroke={T.gridLine} strokeWidth="1"
        />
      ))}
      <polyline points={ipts} fill="none" stroke={T.green} strokeWidth="1.5" strokeLinejoin="round" />
      <polyline points={epts} fill="none" stroke={T.red}   strokeWidth="1.5" strokeLinejoin="round" strokeDasharray="4 3" />
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={px(i)} cy={py(d.income)}  r="3" fill={T.green} />
          <circle cx={px(i)} cy={py(d.expense)} r="3" fill={T.red} />
          <text
            x={px(i)} y={H}
            textAnchor="middle"
            fill={T.chartLabel}
            fontSize="10"
            fontFamily="'DM Mono', monospace"
          >
            {d.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function BarRow({ label, value, max, color, T }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 12, color: T.muted }}>{label}</span>
        <span style={{ fontSize: 12, color: T.text, fontFamily: "'DM Mono', monospace" }}>
          {fmtK(value)}
        </span>
      </div>
      <div style={{ height: 2, background: T.border, borderRadius: 1 }}>
        <div
          style={{
            width: `${pct}%`, height: "100%",
            background: color, borderRadius: 1,
            transition: "width 0.9s cubic-bezier(0.16,1,0.3,1)",
          }}
        />
      </div>
    </div>
  );
}
