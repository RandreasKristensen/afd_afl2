# (app)/ – the logged-in area

Route group: shares `layout.tsx` (header + nav) and `error.tsx`, no `/app` in the URL.
One folder per role: `manager/`, `trainer/`, `client/`.

## SSR vs CSR split

| Part | Rendered | Why |
|---|---|---|
| Page shell (title, buttons, layout) | Server, **prerendered** | Static HTML → instant first paint, also on navigation |
| Lists, program tables | Server, **streamed** in `<Suspense>` | Data is in the HTML → no spinner → fetch → render waterfall, token stays on server |
| Forms | **Client** component + Server Action | Needs state: pending, errors, adding exercise rows |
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
    <Suspense fallback={<p>Loading...</p>}>
      <ClientList />                       // async: verifySession + api(), streams in
    </Suspense>
  </>;
}
```

## Authorization

Every data component / Server Action calls `verifySession("Role")` itself.
The nav only *hides* links – hiding is UX, not security. The backend checks the token on every call as the last line of defence.
