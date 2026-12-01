# components/ – shared UI

| File | Type | Why |
|---|---|---|
| `nav.tsx` | Server | Reads role + name on the server, sends only the links. Exports `navLinks` (role → start page) |
| `nav-link.tsx` | Client | `usePathname()` to highlight the active link |
| `form.tsx` | Client | The only form wrapper: `useActionState` gives pending state + error/success message |
| `field.tsx` | Server | Label + input. `UserFields` = the 4 fields shared by "new trainer" and "new client" |
| `program-table.tsx` | Server | Program table, shared by trainer and client program pages |
| `loading.tsx` | Server | Suspense fallback text |
| `require-role.tsx` | Server | Role check for form-only pages (no data component to do it). Renders nothing, put it in `<Suspense>` |

## Server vs Client Components

| Server Component (default) | Client Component (`'use client'`) |
|---|---|
| `async`/`await`, fetch data | `useState`, `useActionState`, `useEffect` |
| Read cookies, use secrets | `onClick`, `onChange`, browser APIs |
| Code never shipped to browser | Code shipped + hydrated in browser |

**Rules**

- `'use client'` marks a **boundary**: that file and everything it imports becomes client code. Keep these files small (leaves).
- A Server Component **can render** a Client Component and pass props – props must be serializable (no functions except Server Actions, no class instances), and are **visible in the browser**.
- A Client Component **can't import** a Server Component, but can receive one as `children`.
  That's how forms work here: `<Form>` is client, the `<Field>`s inside it are rendered on the server and passed as `children`.
- Server Actions (`'use server'`) can be passed as props to Client Components – the browser only gets a reference ID, the code stays on the server.
  `addExercise.bind(null, programId)` pre-fills the first argument, so the form doesn't need a hidden id field.

## Styling

Tailwind utility classes + a small palette in `app/globals.css` (`@theme`).
Repeated combinations live as `.card`, `.input`, `.label`, `.btn`, `.link`, `.page-title`.

| Token | Hex | Used for |
|---|---|---|
| `night` | `#12071f` | Page background |
| `plum` | `#1e0b35` | Cards, header |
| `violet` | `#3a1c66` | Borders, table lines, hover |
| `lilac` | `#b9a3d9` | Secondary text |
| `mist` | `#f1eafd` | Main text |
| `grape` | `#6d28d9` | Buttons |
| `neon` | `#39ff14` | Small details only: logo, item titles, active nav link, input focus, success text |
| `danger` | `#ff5c8a` | Errors |

Tailwind generates classes from the tokens automatically: `bg-plum`, `text-neon`, `border-violet`,
and opacity variants like `bg-violet/40`. `shadow-glow` = soft purple glow on button hover. Rule: neon is never a large area, only text-sized details.
