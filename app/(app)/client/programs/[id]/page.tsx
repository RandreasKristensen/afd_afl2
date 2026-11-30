import { Suspense } from "react";
import Link from "next/link";
import { Loading } from "@/components/loading";
import { ProgramTable } from "@/components/program-table";
import { api } from "@/lib/api";
import { verifySession } from "@/lib/session";
import type { WorkoutProgram } from "@/lib/types";

// Read-only version of the trainer's program page.
export default function MyProgramPage({ params }: PageProps<"/client/programs/[id]">) {
  return (
    <div className="flex flex-col gap-6">
      <Link href="/client/programs" className="link text-sm">
        ← My programs
      </Link>
      <Suspense fallback={<Loading what="program" />}>
        <Program params={params} />
      </Suspense>
    </div>
  );
}

async function Program({ params }: { params: Promise<{ id: string }> }) {
  await verifySession("Client");
  const { id } = await params;
  const program = await api<WorkoutProgram>(`/WorkoutPrograms/${id}`);

  return <ProgramTable program={program} />;
}
