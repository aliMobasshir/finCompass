import { useState, useCallback, useEffect } from "react";
import { LIGHT, DARK } from "./theme/tokens";
import { useTransactions } from "./hooks/useTransactions";
import Header from "./components/Header";
import Overview from "./components/Overview";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import TxnForm from "./components/TxnForm";

export default function App() {
  const [dark,     setDark]     = useState(() => { try { return localStorage.getItem("fincompass_dark") === "1"; } catch { return false; } });
  const [role,     setRole]     = useState("admin");
  const [tab,      setTab]      = useState("overview");
  const [formOpen, setFormOpen] = useState(false);
  const [editTxn,  setEditTxn]  = useState(null);
  const [toast,    setToast]    = useState(null);

  const T = dark ? DARK : LIGHT;

  const {
    txns,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    monthlyData,
    balanceTrend,
    catBreakdown,
    stats,
    months,
  } = useTransactions();

  useEffect(() => {
    try { localStorage.setItem("fincompass_dark", dark ? "1" : "0"); } catch {}
  }, [dark]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const openAdd = () => { setEditTxn(null); setFormOpen(true); };
  const openEdit = (txn) => { setEditTxn(txn); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditTxn(null); };

  const handleSave = useCallback((form) => {
    if (editTxn) {
      updateTransaction(editTxn.id, form);
      notify("Updated");
    } else {
      addTransaction(form);
      notify("Added");
    }
    closeForm();
  }, [editTxn, addTransaction, updateTransaction]);

  const handleDelete = useCallback((id) => {
    deleteTransaction(id);
    notify("Deleted");
  }, [deleteTransaction]);

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "'DM Sans', sans-serif", color: T.text, fontSize: 14, transition: "background 0.2s, color 0.2s" }}>
      <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@700&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 24, right: 24,
          background: T.text, color: T.surface,
          padding: "10px 18px", borderRadius: 4,
          fontSize: 12, zIndex: 9999, letterSpacing: "0.03em",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          transition: "background 0.2s",
        }}>
          {toast}
        </div>
      )}

      <Header
        T={T}
        tab={tab}
        setTab={setTab}
        dark={dark}
        toggleDark={() => setDark((d) => !d)}
        role={role}
        setRole={setRole}
      />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 24px" }}>
        {tab === "overview" && (
          <Overview
            T={T}
            stats={stats}
            monthlyData={monthlyData}
            balanceTrend={balanceTrend}
            catBreakdown={catBreakdown}
            txns={txns}
            onViewAll={() => setTab("transactions")}
          />
        )}

        {tab === "transactions" && (
          <Transactions
            T={T}
            txns={txns}
            role={role}
            months={months}
            onAdd={openAdd}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        )}

        {tab === "insights" && (
          <Insights
            T={T}
            txns={txns}
            stats={stats}
            monthlyData={monthlyData}
            catBreakdown={catBreakdown}
          />
        )}
      </main>

      {formOpen && (
        <TxnForm
          onSave={handleSave}
          onClose={closeForm}
          existing={editTxn}
          T={T}
        />
      )}
    </div>
  );
}
