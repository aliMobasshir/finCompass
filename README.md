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

## Running Locally

**Prerequisites:** Node.js 18+ and npm installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

Other commands:
```bash
npm run build    # Production build → dist/
npm run preview  # Preview the production build locally
```

## Deploying to Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally (once)
npm i -g vercel

# Deploy from the project root
vercel
```

Follow the prompts:
- Set up and deploy → **Y**
- Which scope → your account
- Link to existing project → **N** (first time)
- Project name → `fincompass` (or anything you like)
- Directory → `.` (current)
- Override settings → **N** (Vercel auto-detects Vite)

For subsequent deployments:
```bash
vercel --prod   # deploy to production URL
```

### Option B — GitHub + Vercel Dashboard (zero CLI)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project**.
3. Import your GitHub repo.
4. Vercel auto-detects Vite. Leave all build settings as-is.
5. Click **Deploy**.

Every `git push` to `main` will auto-deploy after that.

## Notes

- Data is stored in `localStorage` — nothing is sent to any server.
- The `vercel.json` handles client-side routing so page refreshes work correctly.
