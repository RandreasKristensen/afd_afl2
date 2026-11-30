# (app)/ – the logged-in area

Route group: shares `layout.tsx` (header + nav) and `error.tsx`, no `/app` in the URL.
One folder per role: `manager/`, `trainer/`, `client/`. Each role's Server Actions are in its `actions.ts`.

| URL | Shows | Endpoint |
|---|---|---|
| `/manager/trainers/new` | Create personal trainer | `POST /Users` |
| `/trainer/clients` (+ `/new`) | Client list, create client | `GET /Users/Clients`, `POST /Users` |
| `/trainer/programs` | Program list (+ client name) | `GET /WorkoutPrograms/trainer` + `/Users/Clients` in parallel |
| `/trainer/programs/new` | Create program for a client | `POST /WorkoutPrograms` → redirect to the program |
| `/trainer/programs/[id]` | Program table + add exercise | `GET /WorkoutPrograms/{id}`, `POST /Exercises/Program/{id}` |
| `/client/programs` | List, or straight to the program if there is only one | `GET /WorkoutPrograms` |
| `/client/programs/[id]` | Program table, read-only | `GET /WorkoutPrograms/{id}` |

Creating a program is two steps (create → add exercises on its page), matching the two requirements and avoiding a dynamic multi-row form.

## SSR vs CSR split

| Part | Rendered | Why |
|---|---|---|
| Page shell (title, buttons, layout) | Server, **prerendered** | Static HTML → instant first paint, also on navigation |
| Lists, program tables | Server, **streamed** in `<Suspense>` | Data is in the HTML → no spinner → fetch → render waterfall, token stays on server |
| Forms | Fields on the server, `<Form>` wrapper is **Client** + Server Action | Only the pending/error state needs the browser |
| Active nav link | **Client** (`NavLink`) | `usePathname()` needs the browser URL |

Rule of thumb: **Server = data and security, Client = interaction.**

## Why not fetch in the browser (classic CSR)?

- Slower: blank page → JS loads → fetch → render. With SSR the first response already contains the data.
- Less secure: the browser would need the token, so it couldn't be `httpOnly`.
- More JS shipped: Server Components send HTML, not component code.

## Page pattern (see `trainer/clients/page.tsx`)

```tsx
export default function Page() {          // sync, static → part of the prerendered shell
  return <>
    <h1>Clients</h1>
    <Suspense fallback={<Loading what="clients" />}>
      <ClientList />                       // async: verifySession + api(), streams in
    </Suspense>
  </>;
}
```

Dynamic pages (`[id]`) pass the `params` Promise into the data component and `await` it there,
because the id is only known at request time.

## After a mutation

- Create → `redirect()` to the new thing (client list, program page).
- Add exercise → `refresh()`: re-renders the current page on the server, so the table shows the new row.

## Authorization

Every data component / Server Action calls `verifySession("Role")` itself.
The nav only *hides* links – hiding is UX, not security. The backend checks the token on every call as the last line of defence.
