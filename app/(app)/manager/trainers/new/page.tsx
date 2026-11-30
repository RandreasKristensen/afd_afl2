import { UserFields } from "@/components/field";
import { Form } from "@/components/form";
import { createTrainer } from "../../actions";

// No data to fetch: the whole page is part of the static shell.
export default function NewTrainerPage() {
  return (
    <section className="card max-w-lg">
      <h1 className="page-title">New personal trainer</h1>
      <Form action={createTrainer} submitLabel="Create trainer">
        <UserFields />
      </Form>
    </section>
  );
}
