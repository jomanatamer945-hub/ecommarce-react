"use client";

export default function AppError({ retry }: { retry: () => void }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-white px-4 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-pink-100 bg-pink-50/40 p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">We could not load this page</h1>
        <p className="mt-3 text-gray-600">
          The store service may be temporarily unavailable. Please try again.
        </p>
        <button
          type="button"
          onClick={retry}
          className="mt-6 rounded-full bg-pink-500 px-6 py-3 font-semibold text-white transition hover:bg-pink-600"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
