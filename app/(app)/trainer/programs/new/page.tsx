// Create a workout program for a client.
// Plan: Server Component fetches clients (GET /Users/Clients) for the <select>,
// Client Component form adds/removes exercise rows, Server Action -> POST /WorkoutPrograms.
export default function NewProgramPage() {
  return <h1 className="page-title">New workout program</h1>;
}
