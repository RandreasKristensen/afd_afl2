import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Loading } from "@/components/loading";
import { api } from "@/lib/api";
import { verifySession } from "@/lib/session";
import type { WorkoutProgram } from "@/lib/types";

export default function MyProgramsPage() {
  return (
    <>
      <h1 className="page-title">My programs</h1>
      <Suspense fallback={<Loading what="your programs" />}>
        <MyPrograms />
      </Suspense>
    </>
  );
}

async function MyPrograms() {
  await verifySession("Client");
  const programs = await api<WorkoutProgram[]>("/WorkoutPrograms");

  if (programs.length === 0) return <p className="text-lilac">Your trainer hasn&apos;t made a program for you yet.</p>;

  // Only one program: skip the list and show it directly.
  if (programs.length === 1) redirect(`/client/programs/${programs[0].workoutProgramId}`);

  return (
    <ul className="card divide-y divide-violet p-0">
      {programs.map((program) => (
        <li key={program.workoutProgramId}>
          <Link href={`/client/programs/${program.workoutProgramId}`} className="block px-6 py-4 hover:bg-violet/40">
            <p className="font-medium text-neon">{program.name}</p>
            <p className="text-sm text-lilac">{program.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
