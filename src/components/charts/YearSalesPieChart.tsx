import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { SalesChartProps } from "@/features/sales/types";

const COLORS = ["#4f46e5", "#22c55e", "#f97316", "#ec4899", "#06b6d4", "#eab308"];

export function YearSalesPieChart({ data }: SalesChartProps) {
  const total = data.reduce((sum, record) => sum + record.sales, 0);

  const normalized = data.map((record) => ({
    name: record.month,
    value: record.sales,
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Tooltip
          formatter={(value, _name, props) => {
            const numericValue =
              typeof value === "number"
                ? value
                : typeof value === "string"
                ? Number(value)
                : 0;
            const percentage =
              total > 0 ? (numericValue / total) * 100 : 0;
            return [
              `$${numericValue.toLocaleString()} (${percentage.toFixed(1)}%)`,
              props?.name ?? "Sales",
            ];
          }}
        />
        <Legend />
        <Pie
          data={normalized}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
          innerRadius={60}
          paddingAngle={2}
        >
          {normalized.map((entry, index) => (
            <Cell
              key={entry.name}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
