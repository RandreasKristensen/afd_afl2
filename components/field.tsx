type Props = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  textarea?: boolean;
};

export function Field({ label, name, type = "text", required, placeholder, textarea }: Props) {
  return (
    <label className="label">
      {label}
      {textarea ? (
        <textarea name={name} required={required} placeholder={placeholder} rows={3} className="input" />
      ) : (
        <input name={name} type={type} required={required} placeholder={placeholder} className="input" />
      )}
    </label>
  );
}

// Same four fields when the manager creates a trainer and a trainer creates a client.
export function UserFields() {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
      </div>
      <Field label="Email" name="email" type="email" required />
      <Field label="Password" name="password" type="password" required />
    </>
  );
}
