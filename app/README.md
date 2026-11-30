# app/ – Next.js App Router conventions

**Folders are routes, special file names are roles.**

| File | Role | Angular equivalent |
|---|---|---|
| `page.tsx` | The UI for a URL. Without it the folder isn't a route | Routed component |
| `layout.tsx` | Wraps child pages, **stays mounted** when navigating between them | Shell + `<router-outlet>` |
| `loading.tsx` | Suspense fallback for the whole page | – |
| `error.tsx` | Error boundary (must be a Client Component) | `ErrorHandler` |
| `actions.ts` with `'use server'` | Server Actions: functions the browser can call | Service method + HTTP endpoint in one |

**Folder name conventions**

- `[id]` – dynamic segment. `params` is a **Promise** (`await params`).
- `(app)` – route group: groups routes under one layout **without** adding to the URL. `/trainer/clients`, not `/app/trainer/clients`.
- `_folder` – private, never a route (can hold colocated helpers).

**Rendering in this project (Next 16, `cacheComponents: true`)**

- Everything is a **Server Component** unless the file starts with `'use client'`.
- Nothing is cached unless marked `'use cache'`. All data here is per user, so nothing is cached on purpose.
- Reading `cookies()` / fetching outside `<Suspense>` is a **build error**. That forces the pattern:
  static shell (prerendered HTML) + dynamic parts streamed in → shows as `◐ Partial Prerender` in `npm run build`.
- `partialPrefetching: true`: `<Link>` prefetches one reusable shell per route, so navigation shows the shell instantly.

Root files: `layout.tsx` (html/body), `page.tsx` (`/` → redirect to the role's start page), `globals.css` (Tailwind + a few shared classes).
