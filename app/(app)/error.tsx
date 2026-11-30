"use client";

// Error boundaries must be Client Components (they need the retry button to work).
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="card">
      <p className="mb-4">Something went wrong while loading this page.</p>
      <button onClick={reset} className="btn">
        Try again
      </button>
    </div>
  );
}
