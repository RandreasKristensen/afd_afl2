// Suspense fallback shown while a data component streams in.
export function Loading({ what }: { what: string }) {
  return <p className="animate-pulse text-lilac">Loading {what}...</p>;
}
