import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 py-8">
      <div className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white px-6 py-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Springer Capital Sales Dashboard
        </h1>
        <p className="mt-3 text-sm text-zinc-600">
          A basic Next.js application that follows atomic design principles to
          visualize yearly sales data using interactive charts.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            Open dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
