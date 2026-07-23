import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] bg-white px-4 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-yellow-700">404</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">Page not found</h1>
      <p className="mx-auto mt-4 max-w-xl text-gray-700">
        The page may have moved. Use the links below to find gold-selling
        information or contact the Viraj Jewellers team.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700">Home</Link>
        <Link href="/services/cash-for-gold" className="rounded border border-yellow-600 px-5 py-3 font-medium text-yellow-800 hover:bg-yellow-50">Cash for Gold</Link>
        <Link href="/contact" className="rounded border px-5 py-3 font-medium text-gray-800 hover:bg-gray-50">Contact</Link>
      </div>
    </main>
  );
}
