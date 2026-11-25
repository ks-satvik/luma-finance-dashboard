# Luma Finance

A calm, tactile personal-finance dashboard built as a portfolio-grade frontend project. Luma pairs a distinctive pastel visual language with practical money tools rather than presenting a static dashboard mockup.

## What works

- Overview metrics, responsive SVG balance chart, and spending breakdown
- Transaction search, category/type filters, creation, deletion, and CSV export
- Editable monthly budget limits and spending progress
- Savings goals with contributions and progress tracking
- Persistent browser storage, dark mode, responsive navigation, and form validation
- Desktop, tablet, and mobile layouts

## Local setup

The project has its own dependencies and lockfile, so it does not rely on global packages.

```bash
pnpm install
pnpm dev
```

Production verification:

```bash
pnpm lint
pnpm build
```

## Stack

React 19, TypeScript, Vite, Lucide icons, custom CSS, SVG charts, and `localStorage` persistence.

## Product notes

Demo data is intentionally warm and believable, with a fictional user and merchants. Data stays in the current browser; use the browser's site-data controls to reset the demo.
