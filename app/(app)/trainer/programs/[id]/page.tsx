import { Suspense } from "react";
import Link from "next/link";
import { Field } from "@/components/field";
import { Form } from "@/components/form";
import { Loading } from "@/components/loading";
import { ProgramTable } from "@/components/program-table";
import { api } from "@/lib/api";
import { verifySession } from "@/lib/session";
import type { WorkoutProgram } from "@/lib/types";
import { addExercise } from "../../actions";

export default function ProgramPage({ params }: PageProps<"/trainer/programs/[id]">) {
  return (
    <div className="flex flex-col gap-6">
      <Link href="/trainer/programs" className="link text-sm">
        ← All programs
      </Link>
      {/* params is a Promise (only known at request time), so it is awaited inside the boundary */}
      <Suspense fallback={<Loading what="program" />}>
        <Program params={params} />
      </Suspense>
    </div>
  );
}

async function Program({ params }: { params: Promise<{ id: string }> }) {
  await verifySession("PersonalTrainer");
  const { id } = await params;
  const program = await api<WorkoutProgram>(`/WorkoutPrograms/${id}`);

  return (
    <>
      <ProgramTable program={program} />
      <section className="card">
        <h2 className="mb-4 text-lg font-semibold">Add exercise</h2>
        <Form action={addExercise.bind(null, program.workoutProgramId)} submitLabel="Add exercise">
          <Field label="Name" name="name" required />
          <Field label="Description" name="description" textarea />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Sets" name="sets" type="number" required />
            <Field label="Reps" name="repetitions" type="number" placeholder="e.g. 10" />
            <Field label="or time" name="time" placeholder="e.g. 30 sec" />
          </div>
        </Form>
      </section>
    </>
  );
}
