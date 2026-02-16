import type { SalesYear } from "@/features/sales/data/yearlySales";

type YearSelectProps = {
  value: SalesYear;
  onChange: (year: SalesYear) => void;
};

export function YearSelect({ value, onChange }: YearSelectProps) {
  return (
    <label className="flex items-center gap-2 text-sm font-medium text-zinc-700">
      <span>Year</span>
      <select
        className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        value={value}
        onChange={(event) => onChange(Number(event.target.value) as SalesYear)}
      >
        <option value={2022}>2022</option>
        <option value={2023}>2023</option>
        <option value={2024}>2024</option>
      </select>
    </label>
  );
}

