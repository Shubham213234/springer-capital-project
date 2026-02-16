 "use client";

import { useMemo, useState } from "react";
import { YearSalesBarChart } from "@/components/charts/YearSalesBarChart";
import { YearSalesLineChart } from "@/components/charts/YearSalesLineChart";
import { YearSalesPieChart } from "@/components/charts/YearSalesPieChart";
import { SalesControls } from "@/components/molecules/SalesControls";
import { SalesSummaryCard } from "@/components/molecules/SalesSummaryCard";
import {
  monthlySales,
  yearlySalesSummary,
  type SalesYear,
} from "@/features/sales/data/yearlySales";
import type { ChartType, SalesFilters } from "@/features/sales/types";

const defaultFilters: SalesFilters = {
  year: 2024,
  minSalesThreshold: 0,
  chartType: "bar",
};

function filterMonthlySales(filters: SalesFilters) {
  return monthlySales.filter(
    (record) =>
      record.year === filters.year &&
      record.sales >= filters.minSalesThreshold
  );
}

function findSummary(year: SalesYear) {
  return yearlySalesSummary.find((summary) => summary.year === year);
}

function ChartView(props: { type: ChartType; filters: SalesFilters }) {
  const filteredData = useMemo(
    () => filterMonthlySales(props.filters),
    [props.filters]
  );

  if (filteredData.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-500">
        No months match the current filter. Try lowering the threshold.
      </div>
    );
  }

  if (props.type === "bar") {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
        <YearSalesBarChart data={filteredData} filters={props.filters} />
      </div>
    );
  }

  if (props.type === "line") {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
        <YearSalesLineChart data={filteredData} filters={props.filters} />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <YearSalesPieChart data={filteredData} filters={props.filters} />
    </div>
  );
}

export function SalesDashboard() {
  const [filters, setFilters] = useState<SalesFilters>(defaultFilters);

  const summary = findSummary(filters.year);

  return (
    <main className="flex min-h-screen flex-col gap-8 bg-zinc-50 px-4 py-8 sm:px-8">
      <header className="max-w-5xl">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Sales overview
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Explore monthly sales for 2022, 2023, and 2024. Adjust the year,
          chart type, and minimum sales threshold to focus on the ranges that
          matter most.
        </p>
      </header>
      <section className="flex flex-col gap-6">
        <SalesControls filters={filters} onChange={setFilters} />
        <ChartView type={filters.chartType} filters={filters} />
        {summary && (
          <SalesSummaryCard
            year={summary.year}
            totalSales={summary.totalSales}
            averageMonthlySales={summary.averageMonthlySales}
            maxMonthlySales={summary.maxMonthlySales}
          />
        )}
      </section>
    </main>
  );
}

