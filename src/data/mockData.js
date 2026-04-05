import { EXPENSE_CATS } from "./constants";

const expAmounts = {
  "Food & Dining" : [300,  1800],
  "Transport"     : [150,   700],
  "Shopping"      : [800,  4500],
  "Housing"       : [28000,32000],
  "Entertainment" : [400,  2500],
  "Healthcare"    : [300,  3500],
  "Utilities"     : [1200, 4500],
};

const expCount = {
  "Food & Dining" : 7,
  "Transport"     : 4,
  "Shopping"      : 2,
  "Housing"       : 1,
  "Entertainment" : 2,
  "Healthcare"    : 1,
  "Utilities"     : 1,
};

export const seedTransactions = () => {
  const txns = [];
  let id = 1;
  const now = new Date();

  for (let m = 5; m >= 0; m--) {
    const base = new Date(now.getFullYear(), now.getMonth() - m, 1);
    const y = base.getFullYear();
    const mo = base.getMonth();

    // Income
    txns.push({
      id: id++,
      date: new Date(y, mo, 1).toISOString().slice(0, 10),
      amount: 85000,
      category: "Salary",
      type: "income",
      desc: "Monthly salary",
    });

    if (Math.random() > 0.4) {
      txns.push({
        id: id++,
        date: new Date(y, mo, 15).toISOString().slice(0, 10),
        amount: Math.round(Math.random() * 20000 + 5000),
        category: "Freelance",
        type: "income",
        desc: "Freelance project",
      });
    }

    if (Math.random() > 0.6) {
      txns.push({
        id: id++,
        date: new Date(y, mo, 22).toISOString().slice(0, 10),
        amount: Math.round(Math.random() * 6000 + 1000),
        category: "Investments",
        type: "income",
        desc: "Dividend",
      });
    }

    // Expenses
    EXPENSE_CATS.forEach((cat) => {
      for (let i = 0; i < expCount[cat]; i++) {
        const [mn, mx] = expAmounts[cat];
        const day = Math.floor(Math.random() * 26) + 1;
        txns.push({
          id: id++,
          date: new Date(y, mo, day).toISOString().slice(0, 10),
          amount: Math.round(Math.random() * (mx - mn) + mn),
          category: cat,
          type: "expense",
          desc: cat,
        });
      }
    });
  }

  return txns.sort((a, b) => b.date.localeCompare(a.date));
};
