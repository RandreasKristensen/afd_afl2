import { Field } from "@/components/field";
import { Form } from "@/components/form";
import { login } from "./actions";

export default function LoginPage() {
  return (
    <main className="card mx-4 mt-24 w-auto max-w-sm self-center sm:w-full">
      <h1 className="page-title">
        <span className="text-neon">Fit</span>ness
      </h1>
      <Form action={login} submitLabel="Log in">
        <Field label="Email" name="email" type="email" required />
        <Field label="Password" name="password" type="password" required />
      </Form>
    </main>
  );
}
