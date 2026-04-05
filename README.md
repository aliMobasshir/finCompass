# FinCompass

A personal finance tracker built with React + Vite. Track income, expenses, and view insights — all stored locally in your browser.

## Project Structure

```
fincompass/
├── index.html              # HTML entry point
├── vite.config.js          # Vite configuration
├── vercel.json             # Vercel SPA routing config
├── package.json
├── .gitignore
└── src/
    ├── main.jsx            # React DOM root
    ├── App.jsx             # Root component, layout, state
    ├── components/
    │   ├── Header.jsx      # Nav bar, dark mode toggle, role switcher
    │   ├── Overview.jsx    # Dashboard summary cards + charts
    │   ├── Transactions.jsx# Filterable transaction table
    │   ├── Insights.jsx    # Spending insights and category breakdown
    │   ├── TxnForm.jsx     # Add / edit transaction modal
    │   └── Charts.jsx      # Shared chart primitives (Sparkline, LineChart, BarRow)
    ├── hooks/
    │   └── useTransactions.js  # All transaction state + derived data
    ├── data/
    │   ├── constants.js    # CATEGORIES, EXPENSE_CATS, CAT_COLORS
    │   └── mockData.js     # Seed data generator
    ├── theme/
    │   └── tokens.js       # LIGHT / DARK color tokens
    └── utils/
        └── format.js       # fmt, fmtK, mkKey, mkLabel helpers
```

Thanks
Md Mobasshir Ali