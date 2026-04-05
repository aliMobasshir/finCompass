import { useState, useMemo, useCallback, useEffect } from "react";
import { seedTransactions } from "../data/mockData";
import { mkKey, mkLabel } from "../utils/format";

const STORAGE_KEY = "fincompass_v1";

const loadInitial = () => {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s ? JSON.parse(s) : seedTransactions();
  } catch {
    return seedTransactions();
  }
};

export function useTransactions() {
  const [txns, setTxns] = useState(loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(txns));
    } catch {}
  }, [txns]);

  const addTransaction = useCallback((form) => {
    setTxns((prev) => [
      { ...form, amount: Number(form.amount), id: Date.now() },
      ...prev,
    ]);
  }, []);

  const updateTransaction = useCallback((id, form) => {
    setTxns((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...form, amount: Number(form.amount) } : t
      )
    );
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTxns((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Derived: monthly data ────────────────────────────────
  const monthlyData = useMemo(() => {
    const map = {};
    txns.forEach((t) => {
      const k = mkKey(t.date);
      if (!map[k]) map[k] = { income: 0, expense: 0, label: mkLabel(k) };
      map[k][t.type] += t.amount;
    });
    return Object.entries(map)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-6)
      .map(([, v]) => v);
  }, [txns]);

  // ── Derived: balance trend sparkline ────────────────────
  const balanceTrend = useMemo(() => {
    let b = 0;
    return monthlyData.map((m) => {
      b += m.income - m.expense;
      return b;
    });
  }, [monthlyData]);

  // ── Derived: category breakdown (expenses) ───────────────
  const catBreakdown = useMemo(() => {
    const map = {};
    txns
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => ({ name, value }));
  }, [txns]);

  // ── Derived: current-month stats ─────────────────────────
  const stats = useMemo(() => {
    const curMonthKey = new Date().toISOString().slice(0, 7);
    const cur = txns.filter((t) => mkKey(t.date) === curMonthKey);
    const income  = cur.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expense = cur.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const netBal  =
      txns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0) -
      txns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { income, expense, netBal, savings: income - expense };
  }, [txns]);

  // ── Derived: unique months for filter dropdown ───────────
  const months = useMemo(
    () => [
      "All",
      ...Array.from(new Set(txns.map((t) => mkKey(t.date))))
        .sort()
        .reverse(),
    ],
    [txns]
  );

  return {
    txns,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    monthlyData,
    balanceTrend,
    catBreakdown,
    stats,
    months,
  };
}
