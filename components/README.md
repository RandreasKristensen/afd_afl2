# components/ – shared UI

| File | Type | Why |
|---|---|---|
| `nav.tsx` | Server | Reads the role on the server, sends only the links. Also exports `navLinks` (role → start page) |
| `nav-link.tsx` | Client | `usePathname()` to highlight the active link |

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
- Server Actions (`'use server'`) can be passed to / imported in Client Components – the browser only gets a reference ID, the code stays on the server.

Styling: Tailwind utility classes. Repeated combinations live as `.card`, `.input`, `.btn`, `.page-title` in `app/globals.css`.
