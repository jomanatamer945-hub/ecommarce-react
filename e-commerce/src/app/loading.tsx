export default function Loading() {
  return (
    <main
      className="flex min-h-[50vh] items-center justify-center bg-white"
      role="status"
      aria-live="polite"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-pink-100 border-t-pink-500" />
      <span className="sr-only">Loading page</span>
    </main>
  );
}
