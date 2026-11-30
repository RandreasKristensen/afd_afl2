import { Suspense } from "react";
import { Field } from "@/components/field";
import { Form } from "@/components/form";
import { Loading } from "@/components/loading";
import { api } from "@/lib/api";
import { verifySession } from "@/lib/session";
import type { User } from "@/lib/types";
import { createProgram } from "../../actions";

// Step 1: name, description and client. Step 2 (exercises) happens on the program page.
export default function NewProgramPage() {
  return (
    <section className="card max-w-lg">
      <h1 className="page-title">New workout program</h1>
      <Suspense fallback={<Loading what="clients" />}>
        <ProgramForm />
      </Suspense>
    </section>
  );
}

async function ProgramForm() {
  await verifySession("PersonalTrainer");
  const clients = await api<User[]>("/Users/Clients");

  if (clients.length === 0) return <p className="text-lilac">Create a client first.</p>;

  return (
    <Form action={createProgram} submitLabel="Create program">
      <Field label="Name" name="name" required />
      <Field label="Description" name="description" textarea />
      <label className="label">
        Client
        <select name="clientId" required className="input">
          {clients.map((client) => (
            <option key={client.userId} value={client.userId}>
              {client.firstName} {client.lastName}
            </option>
          ))}
        </select>
      </label>
    </Form>
  );
}
