import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SalesChartProps } from "@/features/sales/types";

export function YearSalesBarChart({ data }: SalesChartProps) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip
          formatter={(value) => {
            const numericValue =
              typeof value === "number"
                ? value
                : typeof value === "string"
                ? Number(value)
                : 0;
            return [`$${numericValue.toLocaleString()}`, "Sales"];
          }}
        />
        <Legend />
        <Bar dataKey="sales" fill="#4f46e5" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
