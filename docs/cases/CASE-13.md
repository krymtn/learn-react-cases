# Case 13 — Data fetching + async UI

**Status:** Complete  

**Phase:** React 102 (intermediate)  
**Code:** `src/cases/Case13DataFetching.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 07 — useEffect](./CASE-07.md), [Case 06 — Conditional rendering](./CASE-06.md)

Use this page when explaining Case 13 to a lead engineer.

---

## Goal

Load remote data and show the user what is happening:

1. Start the request in **`useEffect`**, not in the render body.
2. Track **`loading` → `success` or `error`**.
3. Render a different UI for each status.
4. **Abort** the request on cleanup so a slow response cannot overwrite a newer one.

---

## What we built

| Piece | Role |
|-------|------|
| `USERS_URL` | JSONPlaceholder `/users` — happy path |
| `BROKEN_URL` | A 404 path — error path |
| `useEffect` | `fetch` + `AbortController` |
| Status UI | “Loading…”, user list, or error text |
| Reload / Users / Bad URL | Change `requestId` or `url` to run the effect again |

**Flow:**
```
render (status: loading)
  → effect runs fetch
  → response.ok → set users, status success
  → !ok or network error → status error
cleanup → controller.abort()
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case13DataFetching.jsx` | New — Case 13 lesson UI |
| `src/App.jsx` | Active case switched from 12 → 13 |
| `docs/cases/CASE-13.md` | This lesson brief |
| `docs/cases/CASE-12.md` | Status → Complete |
| `SETUP.md` / `README.md` | Case 13 Active |

---

## Concepts to explain

### Why not fetch during render?
> “Render must be pure. `fetch` is a side effect, so it belongs in `useEffect` — same idea as Case 07, pointed at the network.”

### Three states
> “The screen should never look idle while data is missing. Loading, success, and error are explicit. Conditional rendering (Case 06) picks which block to show.”

### `response.ok`
> “`fetch` only throws on network failure. A 404 still resolves, so we check `response.ok` and throw our own error.”

### Abort on cleanup
> “If the user hits Reload or Bad URL, the previous effect cleans up and aborts. We ignore `AbortError` so that cancel is not shown as a failure.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — brief “Loading…”, then 10 users (name + email).
2. Click **Reload** — loading flashes, list returns.
3. Click **Bad URL** — “Could not load” and the status code.
4. Click **Users** — list comes back.
5. Open the file: point at `useEffect`, `response.ok`, and `controller.abort()`.

**Closing line**
> “Case 13 proves async UI: fetch in an effect, three visible states, and abort so stale responses don’t win.”

---

## Check yourself

- [ ] I know why `fetch` is inside `useEffect`.
- [ ] I can render loading, success, and error separately.
- [ ] I check `response.ok`, not only `try/catch`.
- [ ] I can say what cleanup’s `abort()` is for.
- [ ] I know this is still hand-rolled fetch — not React Query.

---

## Out of scope for this case

- React Query / SWR
- POST / forms that save to a server
- Auth tokens
- Pagination and caching

---

## One-liner for the lead

> “Case 13 is data fetching: `useEffect` loads JSONPlaceholder users, and the UI shows loading, the list, or an error — with abort on cleanup.”
