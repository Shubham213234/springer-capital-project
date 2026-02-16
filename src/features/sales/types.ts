import type { SalesYear, MonthlySalesRecord } from "./data/yearlySales";

export type ChartType = "bar" | "line" | "pie";

export type SalesFilters = {
  year: SalesYear;
  minSalesThreshold: number;
  chartType: ChartType;
};

export type SalesChartProps = {
  data: MonthlySalesRecord[];
  filters: SalesFilters;
};

export type SalesSummaryCardProps = {
  year: SalesYear;
  totalSales: number;
  averageMonthlySales: number;
  maxMonthlySales: number;
};

export type SalesControlChangeHandler = (
  nextFilters: SalesFilters
) => void;

