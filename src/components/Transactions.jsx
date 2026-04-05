import React, { useState, useMemo } from "react";
import { fmt, mkKey } from "../utils/format";
import { CATEGORIES, CAT_COLORS } from "../data/constants";
import { Divider } from "./Charts";

export default function Transactions({ T, txns, role, months, onAdd, onEdit, onDelete }) {
  const [search,  setSearch]  = useState("");
  const [fCat,    setFCat]    = useState("All");
  const [fType,   setFType]   = useState("All");
  const [fMonth,  setFMonth]  = useState("All");
  const [sortBy,  setSortBy]  = useState("date_desc");

  const filtered = useMemo(() => {
    let r = [...txns];
    if (search)        r = r.filter((t) => t.desc.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()));
    if (fCat   !== "All") r = r.filter((t) => t.category === fCat);
    if (fType  !== "All") r = r.filter((t) => t.type     === fType);
    if (fMonth !== "All") r = r.filter((t) => mkKey(t.date) === fMonth);
    const S = {
      date_desc:   (a, b) => b.date.localeCompare(a.date),
      date_asc:    (a, b) => a.date.localeCompare(b.date),
      amount_desc: (a, b) => b.amount - a.amount,
      amount_asc:  (a, b) => a.amount - b.amount,
    };
    return r.sort(S[sortBy]);
  }, [txns, search, fCat, fType, fMonth, sortBy]);

  const card = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, padding: 24 };
  const sel  = { background: "transparent", border: `1px solid ${T.border}`, borderRadius: 4, color: T.text, padding: "6px 10px", fontSize: 12, outline: "none", cursor: "pointer", fontFamily: "inherit" };
  const btn  = (v) => ({
    padding: "7px 16px", borderRadius: 4, border: "1px solid", cursor: "pointer",
    fontSize: 12, fontFamily: "inherit", letterSpacing: "0.03em", fontWeight: 500, transition: "all 0.15s",
    ...(v === "primary"
      ? { background: T.text,        borderColor: T.text,   color: T.surface }
      : { background: "transparent", borderColor: T.border, color: T.muted   }),
  });
  const chip = (c, bg) => ({ display: "inline-block", padding: "2px 8px", borderRadius: 2, fontSize: 11, color: c, background: bg, letterSpacing: "0.02em" });
  const mono = { fontFamily: "'DM Mono', monospace" };
  const cols = `90px 1fr 140px 72px 110px${role === "admin" ? " 88px" : ""}`;

  return (
    <>
      {/* Page header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 22, fontWeight: 700, margin: "0 0 4px", letterSpacing: "-0.02em", color: T.text }}>
            Transactions
          </h1>
          <span style={{ fontSize: 13, color: T.muted }}>{filtered.length} records</span>
        </div>
        {role === "admin" && (
          <button style={btn("primary")} onClick={onAdd}>+ New</button>
        )}
      </div>

      {/* Filter bar */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <input
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1, minWidth: 180,
            background: T.surface, border: `1px solid ${T.border}`,
            borderRadius: 4, color: T.text, padding: "7px 12px",
            fontSize: 13, outline: "none", fontFamily: "inherit",
          }}
        />
        {[
          { v: fCat,   set: setFCat,   opts: ["All", ...CATEGORIES] },
          { v: fType,  set: setFType,  opts: ["All", "income", "expense"] },
          { v: fMonth, set: setFMonth, opts: months },
          { v: sortBy, set: setSortBy, opts: [["date_desc","Newest"],["date_asc","Oldest"],["amount_desc","Highest"],["amount_asc","Lowest"]] },
        ].map((f, i) => (
          <select key={i} value={f.v} onChange={(e) => f.set(e.target.value)} style={sel}>
            {f.opts.map((o) => {
              const [val, lbl] = Array.isArray(o) ? o : [o, o];
              return <option key={val} value={val}>{lbl}</option>;
            })}
          </select>
        ))}
      </div>

      {/* Table */}
      <div style={card}>
        {/* Column headers */}
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: 12, paddingBottom: 10 }}>
          {["Date", "Description", "Category", "Type", "Amount", ...(role === "admin" ? [""] : [])].map((h) => (
            <span key={h} style={{ fontSize: 10, color: T.faint, letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</span>
          ))}
        </div>
        <Divider T={T} />

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "44px 0", color: T.faint }}>
            <div style={{ fontSize: 13 }}>No transactions match your filters</div>
          </div>
        ) : (
          filtered.map((t, i) => (
            <div key={t.id}>
              <div style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "11px 0", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: T.muted, ...mono }}>{t.date}</span>
                <span style={{ fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: T.text }}>{t.desc}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: CAT_COLORS[t.category] || T.faint, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: T.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.category}</span>
                </div>
                <span style={{ ...chip(t.type === "income" ? T.green : T.red, t.type === "income" ? `${T.green}18` : `${T.red}18`), textTransform: "capitalize" }}>
                  {t.type}
                </span>
                <span style={{ fontSize: 13, ...mono, fontWeight: 600, color: t.type === "income" ? T.green : T.red }}>
                  {t.type === "income" ? "+" : "−"}{fmt(t.amount)}
                </span>
                {role === "admin" && (
                  <div style={{ display: "flex", gap: 5 }}>
                    <button style={{ ...btn(), padding: "3px 9px", fontSize: 11 }} onClick={() => onEdit(t)}>Edit</button>
                    <button style={{ ...btn(), padding: "3px 9px", fontSize: 11, color: T.red, borderColor: T.border }} onClick={() => onDelete(t.id)}>Del</button>
                  </div>
                )}
              </div>
              {i < filtered.length - 1 && <Divider T={T} />}
            </div>
          ))
        )}
      </div>
    </>
  );
}
