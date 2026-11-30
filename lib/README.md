# lib/ – server-only data + auth layer

`session.ts` and `api.ts` start with `import "server-only"`: importing it from a Client Component is a **build error**,
so the token and backend URL can never be bundled into browser JavaScript by accident.

| File | Job |
|---|---|
| `types.ts` | TypeScript versions of the backend DTOs (from swagger) |
| `session.ts` | Cookie read/write, decode JWT, `verifySession(...roles)` guard |
| `api.ts` | `api<T>(path, init)` – the only place that calls the backend, adds `Authorization: Bearer` |
| `form.ts` | `FormState` (what a Server Action returns to a form) + `text()` helper to read FormData |

## Data Access Layer (DAL)

`session.ts` + `api.ts` are the DAL: all auth checks and data access live in one place, close to the data.

- `getSession()` is wrapped in React `cache()` → the cookie is read once per request, even if nav + page both ask.
- `verifySession("PersonalTrainer")` → no session: redirect `/login`, wrong role: redirect `/`.
- Called in **every** data component and Server Action. Server Actions are public HTTP endpoints, so they must check for themselves.

## Security notes

- **JWT is only decoded, not verified.** The signing key belongs to the backend. Decoding is only used for routing/UI (role, userId). Real authorization = the backend validating the token on each request.
- **Defence in depth:** `proxy.ts` (cookie exists?) → `verifySession` (valid, not expired, right role?) → backend (signature + permissions).
- **Never pass the `Session` object to a Client Component** – it contains the token. Pass only what the UI needs (e.g. a name).
- Nothing is cached with `'use cache'`: data is per user, and cache keys are stored in plain text.
