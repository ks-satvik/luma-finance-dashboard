<div align="center">
  <img src="./public/luma-mark.svg" width="72" alt="Luma logo" />
  <h1>Luma Finance</h1>
  <p><strong>A simple, thoughtful dashboard for understanding everyday finances.</strong></p>
  <p>
    <a href="#features">Features</a> ·
    <a href="#getting-started">Getting started</a> ·
    <a href="#scripts">Scripts</a> ·
    <a href="#tech-stack">Tech stack</a> ·
    <a href="#data-and-privacy">Privacy</a> ·
    <a href="#roadmap">Roadmap</a>
  </p>
</div>

<!-- Add a screenshot here once you have one, for example:
<p align="center">
  <img src="./public/screenshot.png" width="900" alt="Luma dashboard" />
</p>
-->

Luma brings transactions, monthly budgets, spending patterns, and savings goals into one responsive workspace. It keeps financial information easy to scan instead of burying it under a wall of charts and numbers.

Luma runs entirely in the browser. There is no account to create and no server behind it, and your data stays on your device.

## Features

### Dashboard

- Balance, income, spending, and savings at a glance
- Interactive balance chart with weekly, monthly, and yearly views
- Spending breakdown by category
- Recent transaction activity

### Transactions

- Add income and expense entries, with form validation and clear feedback
- Search by merchant or note
- Filter by transaction type and category
- Delete entries
- Export the filtered list as CSV

### Budgets and goals

- Track spending against a monthly limit for each category
- Adjust budget amounts and current spending
- Follow savings goals and their progress toward completion
- Add contributions directly to a goal

### Experience

- Light and dark themes
- Responsive layouts for desktop, tablet, and mobile
- Data that persists between visits through browser storage
- Accessible controls, labels, and focus states, with keyboard-friendly forms

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or newer
- [pnpm](https://pnpm.io/) 9 or newer

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/luma-finance-dashboard.git
cd luma-finance-dashboard

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

Open the URL that Vite prints in the terminal, usually `http://localhost:5173`.

### Build for production

```bash
pnpm build     # type-check and create a production build
pnpm preview   # serve that build locally
```

Luma is a static frontend, so the build output (`dist/` by default with Vite) can be deployed to any static host.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Type-check and create a production build |
| `pnpm lint` | Run ESLint across the project |
| `pnpm preview` | Preview the production build locally |

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Language | TypeScript |
| Tooling | Vite, ESLint |
| Icons | Lucide React |
| Styling and charts | Custom CSS and hand-built SVG charts |
| Persistence | Browser `localStorage` |

## Project structure

```text
src/
├── App.tsx       # Application views, interactions, and state
├── data.ts       # Initial transactions, budgets, goals, and chart data
├── types.ts      # Shared TypeScript models
├── main.tsx      # Application entry point
└── styles.css    # Design system and responsive styles
```

## Data and privacy

Luma is a frontend-only application. Transactions, budgets, goals, and theme preferences are saved in your browser's `localStorage` and are never sent to a server.

A few things follow from that:

- **Your data lives in one browser.** It does not sync to other browsers or devices.
- **Clearing site data resets Luma.** To start over with the demo data, clear the site's stored data in your browser settings.
- **CSV export gives you a copy.** Export your transactions if you want to keep them outside the browser.

## Roadmap

- [ ] Account-based synchronization across devices
- [ ] Recurring transactions and subscription tracking
- [ ] Custom budget categories
- [ ] Import from CSV or banking exports
- [ ] Additional currencies and locale-aware formatting

## License

This project is available for personal and educational use.
