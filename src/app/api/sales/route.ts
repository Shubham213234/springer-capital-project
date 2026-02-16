import { NextResponse } from "next/server";
import { monthlySales, yearlySalesSummary } from "@/features/sales/data/yearlySales";

export function GET() {
  return NextResponse.json({
    monthlySales,
    yearlySalesSummary,
  });
}

