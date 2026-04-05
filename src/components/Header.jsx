import React from "react";

function DarkToggle({ dark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        width: 36, height: 20, borderRadius: 10, border: "1px solid",
        borderColor: dark ? "#3D3D38" : "#D0CCC6",
        background:  dark ? "#2C2C29" : "#E8E4DE",
        cursor: "pointer", flexShrink: 0,
        display: "flex", alignItems: "center", padding: "0 3px",
        transition: "all 0.25s",
      }}
    >
      <div
        style={{
          width: 12, height: 12, borderRadius: "50%",
          background: dark ? "#E8E4DE" : "#888",
          transform: dark ? "translateX(16px)" : "translateX(0)",
          transition: "transform 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      />
    </button>
  );
}

function CompassIcon({ T }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="8" stroke={T.text} strokeWidth="1" />
      <circle cx="9" cy="9" r="1.5" fill={T.text} />
      <polygon points="9,2 10.2,7.8 9,8.5 7.8,7.8" fill={T.green} />
      <polygon points="9,16 7.8,10.2 9,9.5 10.2,10.2" fill={T.muted} />
    </svg>
  );
}

export default function Header({ T, tab, setTab, dark, toggleDark, role, setRole }) {
  const TABS = ["overview", "transactions", "insights"];

  return (
    <header
      style={{
        background: T.surface,
        borderBottom: `1px solid ${T.border}`,
        padding: "0 32px",
        height: 52,
        display: "flex",
        alignItems: "center",
        gap: 28,
        position: "sticky",
        top: 0,
        zIndex: 100,
        transition: "background 0.2s, border-color 0.2s",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <CompassIcon T={T} />
        <span
          style={{
            fontFamily: "'Libre Baskerville', serif",
            fontSize: 16,
            fontWeight: 700,
            color: T.text,
            letterSpacing: "-0.02em",
          }}
        >
          FinCompass
        </span>
      </div>

      {/* Nav */}
      <nav style={{ display: "flex", gap: 24, marginRight: "auto" }}>
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              background: "none",
              border: "none",
              borderBottom: `1px solid ${tab === t ? T.text : "transparent"}`,
              cursor: "pointer",
              fontSize: 13,
              color: tab === t ? T.text : T.muted,
              fontWeight: tab === t ? 600 : 400,
              padding: "4px 0",
              fontFamily: "inherit",
              letterSpacing: "0.01em",
              transition: "color 0.15s",
            }}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </nav>

      {/* Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <DarkToggle dark={dark} onToggle={toggleDark} />
        <div style={{ width: 1, height: 20, background: T.border }} />
        <span style={{ fontSize: 12, color: T.muted }}>Role</span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            background: "transparent",
            border: `1px solid ${T.border}`,
            borderRadius: 4,
            color: T.text,
            padding: "6px 10px",
            fontSize: 12,
            outline: "none",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>
        <div
          style={{
            width: 6, height: 6, borderRadius: "50%",
            background: role === "admin" ? T.green : T.faint,
          }}
        />
      </div>
    </header>
  );
}
