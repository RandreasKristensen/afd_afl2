import { Suspense } from "react";
import { UserFields } from "@/components/field";
import { Form } from "@/components/form";
import { RequireRole } from "@/components/require-role";
import { createTrainer } from "../../actions";

// The form is part of the static shell, the role check streams in.
export default function NewTrainerPage() {
  return (
    <section className="card max-w-lg">
      <Suspense>
        <RequireRole role="Manager" />
      </Suspense>
      <h1 className="page-title">New personal trainer</h1>
      <Form action={createTrainer} submitLabel="Create trainer">
        <UserFields />
      </Form>
    </section>
  );
}
