import type { ChartType } from "@/features/sales/types";

type ChartTypeToggleProps = {
  value: ChartType;
  onChange: (next: ChartType) => void;
};

const chartTypeLabels: { value: ChartType; label: string }[] = [
  { value: "bar", label: "Bar" },
  { value: "line", label: "Line" },
  { value: "pie", label: "Pie" },
];

export function ChartTypeToggle({ value, onChange }: ChartTypeToggleProps) {
  return (
    <div className="flex flex-col gap-1 text-sm text-zinc-700">
      <span className="font-medium">Chart type</span>
      <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 p-1">
        {chartTypeLabels.map((type) => {
          const active = type.value === value;
          return (
            <button
              key={type.value}
              type="button"
              onClick={() => onChange(type.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-zinc-700 hover:bg-white"
              }`}
            >
              {type.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

