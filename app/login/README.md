# login/ – login flow

```
page.tsx (server) renders <Form action={login}> (client wrapper) with <Field>s
   --submit-->  actions.ts login() (server)
                  ├─ POST /api/Users/login  -> { jwt }
                  ├─ saveToken(jwt) -> httpOnly cookie
                  └─ redirect("/") -> app/page.tsx sends user to role start page
```

| File | Server/Client | Why |
|---|---|---|
| `page.tsx` | Server | No dynamic data → fully static (`○` in build output), instant first paint |
| `components/form.tsx` | **Client** | `useActionState` for the error message and pending state |
| `actions.ts` | Server Action | Talks to the backend and sets the cookie – things the browser must not do |

**Security reasons**

- The JWT is set as an **`httpOnly` cookie**: JavaScript in the browser (including injected XSS code) can't read it.
- `secure` in production (HTTPS only), `sameSite: "lax"` (not sent on cross-site POSTs → CSRF protection).
- Server Actions additionally check the `Origin` header, so other sites can't trigger them.
- The password only travels browser → Next server → backend. It's never stored.
- Error message is generic ("Wrong email or password"), so it doesn't reveal which emails exist.

`logout()` deletes the cookie and redirects to `/login`.
