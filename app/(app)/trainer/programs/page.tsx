import { Suspense } from "react";
import Link from "next/link";
import { Loading } from "@/components/loading";
import { api } from "@/lib/api";
import { verifySession } from "@/lib/session";
import type { User, WorkoutProgram } from "@/lib/types";

export default function ProgramsPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="page-title">Workout programs</h1>
        <Link href="/trainer/programs/new" className="btn">
          New program
        </Link>
      </div>
      <Suspense fallback={<Loading what="programs" />}>
        <ProgramList />
      </Suspense>
    </>
  );
}

async function ProgramList() {
  await verifySession("PersonalTrainer");
  // Both requests run at the same time instead of one after the other.
  const [programs, clients] = await Promise.all([
    api<WorkoutProgram[]>("/WorkoutPrograms/trainer"),
    api<User[]>("/Users/Clients"),
  ]);

  if (programs.length === 0) return <p className="text-lilac">No programs yet.</p>;

  const clientName = (id: number | null) => {
    const client = clients.find((c) => c.userId === id);
    return client ? `${client.firstName} ${client.lastName}` : "No client";
  };

  return (
    <ul className="card divide-y divide-violet p-0">
      {programs.map((program) => (
        <li key={program.workoutProgramId}>
          <Link href={`/trainer/programs/${program.workoutProgramId}`} className="block px-6 py-4 hover:bg-violet/40">
            <p className="font-medium text-neon">{program.name}</p>
            <p className="text-sm text-lilac">
              {clientName(program.clientId)} · {program.exercises?.length ?? 0} exercises
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
