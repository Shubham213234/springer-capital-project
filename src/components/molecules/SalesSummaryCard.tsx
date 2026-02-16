import type { SalesSummaryCardProps } from "@/features/sales/types";

export function SalesSummaryCard({
  year,
  totalSales,
  averageMonthlySales,
  maxMonthlySales,
}: SalesSummaryCardProps) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <header className="flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold text-zinc-900">
          Sales summary
        </h2>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
          {year}
        </span>
      </header>
      <dl className="grid grid-cols-1 gap-4 text-sm text-zinc-700 sm:grid-cols-3">
        <div>
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Total sales
          </dt>
          <dd className="mt-1 text-base font-semibold text-zinc-900">
            ${totalSales.toLocaleString()}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Average per month
          </dt>
          <dd className="mt-1 text-base font-semibold text-zinc-900">
            ${averageMonthlySales.toFixed(0)}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Best month
          </dt>
          <dd className="mt-1 text-base font-semibold text-zinc-900">
            ${maxMonthlySales.toLocaleString()}
          </dd>
        </div>
      </dl>
    </section>
  );
}

