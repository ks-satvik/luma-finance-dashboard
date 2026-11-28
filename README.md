<div align="center">
  <img src="./public/luma-mark.svg" width="72" alt="Luma logo" />
  <h1>Luma Finance</h1>
  <p>A simple, thoughtful dashboard for understanding everyday finances.</p>
</div>

Luma brings transactions, monthly budgets, spending patterns, and savings goals into one responsive workspace. It is designed to make financial information easy to scan without turning the experience into a wall of charts and numbers.

## Features

### Dashboard

- At-a-glance balance, income, spending, and savings metrics
- Interactive weekly, monthly, and yearly balance views
- Category-based spending breakdown
- Recent transaction activity

### Transactions

- Add income and expense entries
- Search by merchant or note
- Filter by transaction type and category
- Delete transactions and export filtered data as CSV
- Form validation with clear feedback

### Budgets and goals

- Track spending against monthly category limits
- Adjust budget amounts and current spending
- Monitor savings goals and their completion progress
- Add contributions directly to a selected goal

### Experience

- Light and dark themes
- Responsive layouts for desktop, tablet, and mobile
- Persistent data using browser storage
- Accessible controls, labels, focus states, and keyboard-friendly forms

## Getting started

### Requirements

- Node.js 20 or newer
- [pnpm](https://pnpm.io/) 9 or newer

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/luma-finance-dashboard.git
cd luma-finance-dashboard
pnpm install
pnpm dev
```

Vite will print the local development URL in the terminal, usually `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Type-check and create a production build |
| `pnpm lint` | Run ESLint across the project |
| `pnpm preview` | Preview the production build locally |

## Built with

- React 19
- TypeScript
- Vite
- Lucide React
- Custom CSS and SVG charts
- Browser `localStorage`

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

Luma is a frontend-only application. Transactions, budgets, goals, and theme preferences are stored locally in the current browser and are not sent to a server.

To reset the demo, clear the site's stored data through your browser settings.

## Future improvements

- Account-based synchronization across devices
- Recurring transactions and subscription tracking
- Custom budget categories
- Import from CSV or banking exports
- Additional currencies and locale-aware formatting

## License

This project is available for personal and educational use.
