import { YearSelect } from "@/components/atoms/YearSelect";
import { ThresholdInput } from "@/components/atoms/ThresholdInput";
import { ChartTypeToggle } from "@/components/atoms/ChartTypeToggle";
import type {
  SalesFilters,
  SalesControlChangeHandler,
} from "@/features/sales/types";

type SalesControlsProps = {
  filters: SalesFilters;
  onChange: SalesControlChangeHandler;
};

export function SalesControls({ filters, onChange }: SalesControlsProps) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-wrap items-end gap-4">
        <YearSelect
          value={filters.year}
          onChange={(year) =>
            onChange({
              ...filters,
              year,
            })
          }
        />
        <ThresholdInput
          value={filters.minSalesThreshold}
          onChange={(minSalesThreshold) =>
            onChange({
              ...filters,
              minSalesThreshold,
            })
          }
        />
      </div>
      <ChartTypeToggle
        value={filters.chartType}
        onChange={(chartType) =>
          onChange({
            ...filters,
            chartType,
          })
        }
      />
    </section>
  );
}

