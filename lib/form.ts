// Shared by all forms: what a Server Action returns to useActionState.
export type FormState = { error?: string; message?: string } | undefined;

export function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}
