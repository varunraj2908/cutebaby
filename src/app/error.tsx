"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-stone-500">{error.message}</p>
      <button onClick={reset} className="rounded-md bg-brand px-4 py-2 text-white">
        Try again
      </button>
    </section>
  );
}
