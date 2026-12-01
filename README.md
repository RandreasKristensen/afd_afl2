# Fitness – SWAFE assignment 2

Next.js front end for the fitness backend (`https://assignment2.swafe.dk/swagger`).
Managers create trainers, trainers create clients and workout programs, clients view their programs.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, shows which routes are static (○) / partially prerendered (◐)
```

Optional `.env.local`: `API_URL=https://assignment2.swafe.dk` (that is also the default).

## Folder map

| Folder | What lives there | Notes |
|---|---|---|
| `app/` | Routes (folders = URLs) | [app/README.md](app/README.md) – Next.js conventions |
| `app/login/` | Login page, form, Server Actions | [app/login/README.md](app/login/README.md) – login flow + security |
| `app/(app)/` | Everything behind login | [app/(app)/README.md](app/(app)/README.md) – SSR vs CSR split |
| `components/` | Shared UI | [components/README.md](components/README.md) – Server vs Client Components |
| `lib/` | Server-only data + auth layer | [lib/README.md](lib/README.md) – security |
| `proxy.ts` | Runs before every request | Optimistic "logged in?" redirect only |

## The three rules this app follows

1. **Server by default.** Pages are Server Components. `'use client'` only on small leaves that need state, events or browser APIs.
2. **Browser JavaScript cannot read the token.** It lives in an `httpOnly` cookie and the backend is only called from the server (`lib/api.ts`).
3. **Static shell first, data streams after.** Anything reading cookies or fetching sits inside `<Suspense>`, so headings and nav render instantly.

## Submission checklist

- [x] Prefix: `rand` (group 17)
- [x] Deployed URL: https://afd-afl2.vercel.app
- [ ] Video showing every requirement (one per role)
- [ ] `participants.txt` in the root, `node_modules` deleted, zipped as `auXXXXXX.zip`
