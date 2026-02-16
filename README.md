Springer Capital Sales Dashboard is a small analytics playground built with the
Next.js App Router. It follows an atomic component structure and visualizes
mock yearly sales data for 2022, 2023, and 2024 using Recharts.

## Tech stack

- Next.js 16 (App Router, TypeScript)
- React 19
- Tailwind CSS v4
- Recharts for data visualization

## Features

- Atomic-inspired structure:
  - Atoms: primitive inputs (year select, threshold input, chart type toggle)
  - Molecules: composed controls and summary card
  - Organisms: full sales dashboard layout
- Mock yearly sales data for 2022, 2023, 2024
- Multiple chart types:
  - Bar chart
  - Line chart
  - Pie chart
- Custom filter input:
  - Minimum monthly sales threshold filter
  - Year selector
  - Chart type toggle
- Simple API endpoint exposing the same mock data at `/api/sales`
- Dashboard page at `/dashboard` with the sales visualization

## Project structure (selected)

- `src/app/page.tsx` – landing page linking to the dashboard
- `src/app/dashboard/page.tsx` – dashboard route
- `src/app/api/sales/route.ts` – mock API returning sales data
- `src/features/sales/data/yearlySales.ts` – mock sales data and aggregates
- `src/features/sales/types.ts` – shared sales types
- `src/components/atoms/*` – atomic UI primitives
- `src/components/molecules/*` – composed UI building blocks
- `src/components/organisms/SalesDashboard.tsx` – main dashboard composition

## Getting started

First, install dependencies:

```bash
npm install
```

Then run the development server:

```bash
npm run dev
```

When the server is running:

- Open [http://localhost:3000](http://localhost:3000) for the landing page
- Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the sales dashboard
- Open [http://localhost:3000/api/sales](http://localhost:3000/api/sales) to inspect the mock API data

## How the dashboard works

- The dashboard loads mock monthly sales records for each year
- Controls at the top allow you to:
  - Switch between 2022, 2023, and 2024
  - Set a minimum monthly sales threshold (filters out lower months)
  - Swap between bar, line, and pie charts
- The summary card underneath the chart shows:
  - Total yearly sales
  - Average monthly sales
  - Highest monthly sales

Internally, the data is still static, but the `/api/sales` endpoint shows
where a real backend or external API could be integrated later.

## Useful scripts

```bash
# Start dev server
npm run dev

# Run lint checks
npm run lint

# Create a production build
npm run build
```

## GitHub repository

To publish this project on your own GitHub account:

1. Initialize a new repository:
   ```bash
   git init
   git add .
   git commit -m "Initial sales dashboard"
   ```
2. Create a new empty repository on GitHub (for example:
   `springer-capital-sales-dashboard`).
3. Connect and push:
   ```bash
   git remote add origin git@github.com:<your-username>/springer-capital-sales-dashboard.git
   git push -u origin main
   ```
