import React, { useMemo } from "react";
import { fmt, fmtK } from "../utils/format";
import { CAT_COLORS } from "../data/constants";
import { BarRow, Divider } from "./Charts";

export default function Insights({ T, txns, stats, monthlyData, catBreakdown }) {
  const mono = { fontFamily: "'DM Mono', monospace" };
  const card  = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, padding: 24 };
  const label = { fontSize: 11, color: T.muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6, display: "block" };

  const insights = useMemo(() => {
    const top     = catBreakdown[0];
    const savRate = stats.income > 0 ? ((stats.savings / stats.income) * 100).toFixed(1) : 0;
    const prev    = monthlyData[monthlyData.length - 2];
    const curr    = monthlyData[monthlyData.length - 1];
    const delta   = prev && curr ? curr.expense - prev.expense : 0;
    const totalIncome = txns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    return { top, savRate, delta, totalIncome };
  }, [catBreakdown, stats, monthlyData, txns]);

  const statCards = [
    {
      label: "Top Spending Category",
      val: insights.top?.name || "—",
      sub: insights.top ? fmt(insights.top.value) + " this period" : "",
    },
    {
      label: "Savings Rate",
      val: insights.savRate + "%",
      sub: Number(insights.savRate) >= 20 ? "Above recommended 20%" : "Below recommended 20%",
      good: Number(insights.savRate) >= 20,
    },
    {
      label: "Expense Change",
      val: (insights.delta >= 0 ? "+" : "−") + fmt(Math.abs(insights.delta)),
      sub: insights.delta > 0 ? "Expenses rose vs last month" : "Expenses fell vs last month",
      good: insights.delta <= 0,
    },
    {
      label: "Total Income Recorded",
      val: fmtK(insights.totalIncome),
      sub: txns.filter((t) => t.type === "income").length + " transactions",
    },
  ];

  return (
    <>
      {/* Page title */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 22, fontWeight: 700, margin: "0 0 4px", letterSpacing: "-0.02em", color: T.text }}>
          Insights
        </h1>
        <span style={{ fontSize: 13, color: T.muted }}>Patterns from your financial data</span>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 14, marginBottom: 20 }}>
        {statCards.map((c, i) => (
          <div key={i} style={card}>
            <span style={label}>{c.label}</span>
            <div style={{
              fontSize: 20, fontWeight: 700, ...mono, letterSpacing: "-0.02em", marginBottom: 5,
              color: c.good === true ? T.green : c.good === false ? T.red : T.text,
            }}>
              {c.val}
            </div>
            {c.sub && <div style={{ fontSize: 12, color: T.muted }}>{c.sub}</div>}
          </div>
        ))}
      </div>

      {/* Two-column analysis */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {/* Expense distribution */}
        <div style={card}>
          <span style={label}>Expense Distribution</span>
          <div style={{ marginTop: 20 }}>
            {catBreakdown.map((c) => (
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

        {/* Monthly comparison */}
        <div style={card}>
          <span style={label}>Monthly Comparison</span>
          <div style={{ marginTop: 16 }}>
            {monthlyData.map((m, i) => (
              <div key={i} style={{ marginBottom: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: T.text }}>{m.label}</span>
                  <span style={{ fontSize: 12, ...mono, color: m.income > m.expense ? T.green : T.red }}>
                    {m.income > m.expense ? "+" : "−"}{fmtK(Math.abs(m.income - m.expense))}
                  </span>
                </div>
                <div style={{ display: "flex", height: 3, borderRadius: 1, overflow: "hidden" }}>
                  <div style={{ flex: m.income,  background: T.green, opacity: 0.35 }} />
                  <div style={{ flex: m.expense, background: T.red,   opacity: 0.35 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
                  <span style={{ fontSize: 10, color: T.faint }}>{fmtK(m.income)} in</span>
                  <span style={{ fontSize: 10, color: T.faint }}>{fmtK(m.expense)} out</span>
                </div>
              </div>
            ))}
          </div>
          <Divider T={T} />
          <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
            <span style={{ fontSize: 11, color: T.muted, display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 10, height: 2, background: T.green, opacity: 0.5, borderRadius: 1 }} />
              Income
            </span>
            <span style={{ fontSize: 11, color: T.muted, display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 10, height: 2, background: T.red, opacity: 0.5, borderRadius: 1 }} />
              Expenses
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
