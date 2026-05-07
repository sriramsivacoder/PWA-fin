# MintLedger Expense Manager

A production-quality mobile-first PWA for managing expenses, borrowings, investments, and in-hand money fully offline with IndexedDB.

## Architecture

- **React + Vite + JavaScript** for a fast frontend-only app.
- **Dexie.js** owns all IndexedDB persistence inside `src/services`.
- **Zustand** stores hold raw records, loading state, and async actions. Totals are derived in `src/utils/calculations.js`.
- **React Router** renders feature pages inside a persistent mobile app shell.
- **Tailwind CSS** powers a dark, premium finance UI.
- **Recharts** renders dashboard, category, monthly, and portfolio analytics.
- **vite-plugin-pwa** generates the installable service worker and offline asset caching.

## Install

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Feature Structure

```text
src/
  app/
  routes/
  layouts/
  pages/
  components/
  hooks/
  utils/
  services/
  store/
  features/
    dashboard/
    expenses/
    borrowings/
    investments/
    wallet/
  styles/
```

## Offline Data

The IndexedDB database is named `ExpenseTrackerDB` and contains:

- `expenses`
- `borrowings`
- `investments`
- `wallet`

No backend, auth provider, external API, or remote service is used.
