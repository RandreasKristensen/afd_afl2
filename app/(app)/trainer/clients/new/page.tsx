import { Suspense } from "react";
import { UserFields } from "@/components/field";
import { Form } from "@/components/form";
import { RequireRole } from "@/components/require-role";
import { createClient } from "../../actions";

export default function NewClientPage() {
  return (
    <section className="card max-w-lg">
      <Suspense>
        <RequireRole role="PersonalTrainer" />
      </Suspense>
      <h1 className="page-title">New client</h1>
      <Form action={createClient} submitLabel="Create client">
        <UserFields />
      </Form>
    </section>
  );
}
