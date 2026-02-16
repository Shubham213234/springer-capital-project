export type SalesYear = 2022 | 2023 | 2024;

export type MonthlySalesRecord = {
  month: string;
  sales: number;
  year: SalesYear;
};

export type YearlySalesSummary = {
  year: SalesYear;
  totalSales: number;
  averageMonthlySales: number;
  maxMonthlySales: number;
};

export const monthlySales: MonthlySalesRecord[] = [
  { month: "Jan", sales: 42000, year: 2022 },
  { month: "Feb", sales: 38000, year: 2022 },
  { month: "Mar", sales: 45000, year: 2022 },
  { month: "Apr", sales: 47000, year: 2022 },
  { month: "May", sales: 52000, year: 2022 },
  { month: "Jun", sales: 51000, year: 2022 },
  { month: "Jul", sales: 48000, year: 2022 },
  { month: "Aug", sales: 50000, year: 2022 },
  { month: "Sep", sales: 53000, year: 2022 },
  { month: "Oct", sales: 56000, year: 2022 },
  { month: "Nov", sales: 58000, year: 2022 },
  { month: "Dec", sales: 60000, year: 2022 },
  { month: "Jan", sales: 54000, year: 2023 },
  { month: "Feb", sales: 52000, year: 2023 },
  { month: "Mar", sales: 56000, year: 2023 },
  { month: "Apr", sales: 59000, year: 2023 },
  { month: "May", sales: 62000, year: 2023 },
  { month: "Jun", sales: 64000, year: 2023 },
  { month: "Jul", sales: 63000, year: 2023 },
  { month: "Aug", sales: 65000, year: 2023 },
  { month: "Sep", sales: 67000, year: 2023 },
  { month: "Oct", sales: 70000, year: 2023 },
  { month: "Nov", sales: 73000, year: 2023 },
  { month: "Dec", sales: 76000, year: 2023 },
  { month: "Jan", sales: 69000, year: 2024 },
  { month: "Feb", sales: 71000, year: 2024 },
  { month: "Mar", sales: 73000, year: 2024 },
  { month: "Apr", sales: 76000, year: 2024 },
  { month: "May", sales: 78000, year: 2024 },
  { month: "Jun", sales: 80000, year: 2024 },
  { month: "Jul", sales: 82000, year: 2024 },
  { month: "Aug", sales: 84000, year: 2024 },
  { month: "Sep", sales: 86000, year: 2024 },
  { month: "Oct", sales: 88000, year: 2024 },
  { month: "Nov", sales: 90000, year: 2024 },
  { month: "Dec", sales: 93000, year: 2024 },
];

const years: SalesYear[] = [2022, 2023, 2024];

export const yearlySalesSummary: YearlySalesSummary[] = years.map(
  (year: SalesYear) => {
    const records = monthlySales.filter((record) => record.year === year);
    const totalSales = records.reduce((sum, record) => sum + record.sales, 0);
    const averageMonthlySales =
      records.length > 0 ? totalSales / records.length : 0;
    const maxMonthlySales = records.reduce(
      (max, record) => (record.sales > max ? record.sales : max),
      0
    );

    return {
      year,
      totalSales,
      averageMonthlySales,
      maxMonthlySales,
    };
  }
);

