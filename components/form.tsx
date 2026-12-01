"use client";
import { useActionState, type ReactNode } from "react";
import type { FormState } from "@/lib/form";
type Props = {
    action: (state: FormState, formData: FormData) => Promise<FormState>;
    submitLabel: string;
    children: ReactNode;
};
export function Form({ action, submitLabel, children }: Props) {
    const [state, formAction, pending] = useActionState(action, undefined);
    return (<form action={formAction} className="flex flex-col gap-4">
      {children}
      {state?.error && <p className="text-sm text-danger">{state.error}</p>}
      {state?.message && <p className="text-sm text-neon">{state.message}</p>}
      <button disabled={pending} className="btn self-start">
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>);
}
