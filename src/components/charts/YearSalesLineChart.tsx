import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SalesChartProps } from "@/features/sales/types";

export function YearSalesLineChart({ data }: SalesChartProps) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data}>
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
        <Line
          type="monotone"
          dataKey="sales"
          stroke="#22c55e"
          strokeWidth={3}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
