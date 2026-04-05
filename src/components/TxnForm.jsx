import React, { useState } from "react";
import { CATEGORIES } from "../data/constants";

export default function TxnForm({ onSave, onClose, existing, T }) {
  const [form, setForm] = useState(
    existing || {
      date: new Date().toISOString().slice(0, 10),
      amount: "",
      category: "Food & Dining",
      type: "expense",
      desc: "",
    }
  );

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const inp = {
    width: "100%",
    background: T.bg,
    border: `1px solid ${T.border}`,
    borderRadius: 4,
    padding: "9px 12px",
    fontSize: 13,
    color: T.text,
    outline: "none",
    fontFamily: "inherit",
    boxSizing: "border-box",
    colorScheme: T.bg === "#111110" ? "dark" : "light",
  };

  const lbl = {
    fontSize: 11,
    color: T.muted,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    display: "block",
    marginBottom: 5,
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 8,
          padding: 32,
          width: 400,
          maxWidth: "92vw",
          boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: T.text, fontFamily: "'Libre Baskerville', serif" }}>
            {existing ? "Edit Transaction" : "New Transaction"}
          </span>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: T.muted, cursor: "pointer", fontSize: 20, lineHeight: 1, padding: 0 }}
          >
            ×
          </button>
        </div>

        {/* Text fields */}
        {[
          { label: "Date",        key: "date",   type: "date"   },
          { label: "Amount (₹)",  key: "amount", type: "number" },
          { label: "Description", key: "desc",   type: "text"   },
        ].map((f) => (
          <div key={f.key} style={{ marginBottom: 16 }}>
            <label style={lbl}>{f.label}</label>
            <input type={f.type} value={form[f.key]} onChange={set(f.key)} style={inp} />
          </div>
        ))}

        {/* Category */}
        <div style={{ marginBottom: 16 }}>
          <label style={lbl}>Category</label>
          <select value={form.category} onChange={set("category")} style={{ ...inp, cursor: "pointer" }}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        {/* Type toggle */}
        <div style={{ marginBottom: 24 }}>
          <label style={lbl}>Type</label>
          <div style={{ display: "flex", gap: 8 }}>
            {["expense", "income"].map((t) => (
              <button
                key={t}
                onClick={() => setForm((f) => ({ ...f, type: t }))}
                style={{
                  flex: 1, padding: "9px", borderRadius: 4, border: "1px solid",
                  cursor: "pointer", fontSize: 12, letterSpacing: "0.04em",
                  textTransform: "capitalize", transition: "all 0.15s", fontFamily: "inherit",
                  borderColor: form.type === t ? T.text  : T.border,
                  background:  form.type === t ? T.text  : "transparent",
                  color:       form.type === t ? T.surface : T.muted,
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={() => { if (form.amount && form.date) onSave(form); }}
          style={{
            width: "100%", padding: "11px",
            background: T.text, borderRadius: 4, border: "none",
            color: T.surface, fontWeight: 500, cursor: "pointer",
            fontSize: 13, letterSpacing: "0.03em", fontFamily: "inherit",
          }}
        >
          {existing ? "Update" : "Add Transaction"}
        </button>
      </div>
    </div>
  );
}
