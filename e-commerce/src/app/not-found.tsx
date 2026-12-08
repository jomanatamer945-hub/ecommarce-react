import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-white px-4 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-pink-100 bg-pink-50/40 p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-500">404</p>
        <h1 className="mt-2 text-2xl font-bold text-gray-900">Page not found</h1>
        <p className="mt-3 text-gray-600">The page or item you requested could not be found.</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-pink-500 px-6 py-3 font-semibold text-white transition hover:bg-pink-600"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
