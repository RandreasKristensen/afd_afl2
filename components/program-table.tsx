import type { WorkoutProgram } from "@/lib/types";

// Shared by the trainer's and the client's program page.
export function ProgramTable({ program }: { program: WorkoutProgram }) {
  const exercises = program.exercises ?? [];

  return (
    <section className="card">
      <h1 className="page-title mb-1">{program.name}</h1>
      <p className="mb-6 text-lilac">{program.description}</p>

      {exercises.length === 0 ? (
        <p className="text-lilac">No exercises yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-sm text-lilac">
              <tr className="border-b border-violet">
                <th className="py-2 pr-4">Exercise</th>
                <th className="py-2 pr-4">Description</th>
                <th className="py-2 pr-4">Sets</th>
                <th className="py-2">Reps/time</th>
              </tr>
            </thead>
            <tbody>
              {exercises.map((exercise) => (
                <tr key={exercise.exerciseId} className="border-b border-violet align-top last:border-0">
                  <td className="py-3 pr-4 font-medium text-neon">{exercise.name}</td>
                  <td className="py-3 pr-4 text-sm text-lilac">{exercise.description}</td>
                  <td className="py-3 pr-4">{exercise.sets}</td>
                  {/* The API sends time: "" when the exercise is counted in reps */}
                  <td className="py-3">{exercise.time || exercise.repetitions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
