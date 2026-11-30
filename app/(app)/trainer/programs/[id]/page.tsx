// One workout program + form to add an exercise.
// Plan: GET /WorkoutPrograms/{id} rendered as a table (Server Component),
// add-exercise form -> Server Action -> POST /Exercises/Program/{id}, then refresh the page.
// params is a Promise: await it inside the <Suspense> data component, not in the page itself.
export default function ProgramPage() {
  return <h1 className="page-title">Workout program</h1>;
}
