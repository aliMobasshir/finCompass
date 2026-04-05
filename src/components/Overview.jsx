import React from "react";
import { fmt } from "../utils/format";
import { CAT_COLORS } from "../data/constants";
import { Sparkline, LineChart, BarRow, Divider } from "./Charts";

export default function Overview({ T, stats, monthlyData, balanceTrend, catBreakdown, txns, onViewAll }) {
  const card  = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, padding: 24 };
  const label = { fontSize: 11, color: T.muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6, display: "block" };
  const mono  = { fontFamily: "'DM Mono', monospace" };

  return (
    <>
      {/* Page title */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 22, fontWeight: 700, margin: "0 0 4px", letterSpacing: "-0.02em", color: T.text }}>
          Overview
        </h1>
        <span style={{ fontSize: 13, color: T.muted }}>
          {new Date().toLocaleString("default", { month: "long", year: "numeric" })}
        </span>
      </div>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 14, marginBottom: 20 }}>
        {[
          { label: "Net Balance",      value: stats.netBal,  spark: balanceTrend },
          { label: "Monthly Income",   value: stats.income },
          { label: "Monthly Expenses", value: stats.expense },
          { label: "Savings",          value: stats.savings },
        ].map((c, i) => (
          <div key={i} style={card}>
            <span style={label}>{c.label}</span>
            <div style={{ fontSize: 24, fontWeight: 700, ...mono, letterSpacing: "-0.03em", lineHeight: 1, color: i === 3 && stats.savings < 0 ? T.red : T.text }}>
              {fmt(c.value)}
            </div>
            {c.spark && (
              <div style={{ marginTop: 10 }}>
                <Sparkline data={c.spark} color={T.text} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 14, marginBottom: 20 }}>
        {/* Line chart */}
        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <span style={label}>Monthly Trend</span>
              <div style={{ fontSize: 12, color: T.muted }}>6-month view</div>
            </div>
            <div style={{ display: "flex", gap: 14, fontSize: 11, color: T.muted }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <svg width="16" height="2"><line x1="0" y1="1" x2="16" y2="1" stroke={T.green} strokeWidth="1.5" /></svg>
                Income
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <svg width="16" height="2"><line x1="0" y1="1" x2="16" y2="1" stroke={T.red} strokeWidth="1.5" strokeDasharray="4 2" /></svg>
                Expenses
              </span>
            </div>
          </div>
          <LineChart data={monthlyData} T={T} />
        </div>

        {/* Category bar breakdown */}
        <div style={card}>
          <span style={label}>Spending Breakdown</span>
          <div style={{ marginTop: 18 }}>
            {catBreakdown.slice(0, 6).map((c) => (
              <BarRow
                key={c.name}
                label={c.name}
                value={c.value}
                max={catBreakdown[0]?.value || 1}
                color={CAT_COLORS[c.name] || "#ccc"}
                T={T}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Recent transactions */}
      <div style={card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={label}>Recent Transactions</span>
          <button
            onClick={onViewAll}
            style={{
              padding: "7px 16px", borderRadius: 4, border: `1px solid ${T.border}`,
              cursor: "pointer", fontSize: 12, fontFamily: "inherit",
              letterSpacing: "0.03em", fontWeight: 500,
              background: "transparent", color: T.muted, transition: "all 0.15s",
            }}
          >
            View all
          </button>
        </div>
        {txns.slice(0, 6).map((t, i) => (
          <div key={t.id}>
            {i > 0 && <Divider T={T} />}
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "11px 0" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: CAT_COLORS[t.category] || T.faint, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: T.text }}>
                  {t.desc}
                </div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 1 }}>
                  {t.category} · {t.date}
                </div>
              </div>
              <div style={{ ...mono, fontSize: 13, fontWeight: 600, color: t.type === "income" ? T.green : T.red, flexShrink: 0 }}>
                {t.type === "income" ? "+" : "−"}{fmt(t.amount)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
