# Case 12 — React Router

**Status:** Complete  

**Phase:** React 102 (intermediate)  
**Code:** `src/cases/Case12ReactRouter.jsx`  
**Wired in:** `src/App.jsx`  
**Library:** `react-router-dom`  
**Builds on:** [Case 11 — Context](./CASE-11.md), [Case 06 — Conditional rendering](./CASE-06.md)

Use this page when explaining Case 12 to a lead engineer.

---

## Goal

Show different screens from **one** React app using the URL:

1. **`BrowserRouter`** listens to the browser address bar.
2. **`Link` / `NavLink`** change the URL without a full page reload.
3. **`Routes` + `Route`** render the component that matches the path.
4. **`useParams`** reads dynamic pieces (`/users/:name`).
5. **`Navigate`** redirects — here, a signed-out visit to `/dashboard` goes to `/login`.

---

## What we built

| Piece | Role |
|-------|------|
| `BrowserRouter` | Enables routing for this case |
| Nav | `NavLink`s: Home, About, User, Dashboard, Login |
| `HomePage` / `AboutPage` | Static routes |
| `UserPage` | `useParams()` → `name` |
| `LoginPage` | Fake sign-in (`useState`), then `useNavigate('/dashboard')` |
| `RequireUser` | If no user, `<Navigate to="/login" replace />` |
| `NotFoundPage` | `path="*"` catch-all |

**Flow:**
```
click NavLink → URL changes
Routes matches path → one page component renders
/dashboard + no user → Navigate → /login
```

---

## What changed in the project

| File | Change |
|------|--------|
| `package.json` | Added `react-router-dom` |
| `src/cases/Case12ReactRouter.jsx` | New — Case 12 lesson UI |
| `src/App.jsx` | Active case switched from 11 → 12 |
| `src/App.css` | Nav link styles |
| `docs/cases/CASE-12.md` | This lesson brief |
| `docs/cases/CASE-11.md` | Status → Complete |
| `SETUP.md` / `README.md` | Case 12 Active |

---

## Concepts to explain

### Not a new page load
> “Vite still serves one `index.html`. Router swaps React components when the path changes. The app header stays mounted.”

### Declarative routes
> “We don’t `if (url === '/about')` by hand. `<Route path="/about" element={<AboutPage />} />` is the map.”

### Params vs query
> “`:name` is part of the path. `useParams()` returns `{ name: 'ada' }` for `/users/ada`.”

### Protected route
> “`RequireUser` is a gate. No user → `<Navigate>`. This is the shape of a real login redirect; the session is still fake React state, not a server.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 12, URL `/`.
2. Click About, User — address bar changes, header does not reload.
3. Open `/users/lin` via the link — same `UserPage`, different name.
4. Click Dashboard while signed out — land on `/login`.
5. Sign in as Ada — land on Dashboard.
6. Log out, visit `/dashboard` again — redirected.
7. Type a junk path — Not found.

**Closing line**
> “Case 12 proves routing: the URL selects the screen, links don’t reload the app, and `Navigate` can guard a page.”

---

## Check yourself

- [ ] I can add a `Route` and a `NavLink` for a new path.
- [ ] I know why `NavLink` to `/` needs `end`.
- [ ] I can read a `:param` with `useParams`.
- [ ] I can redirect with `Navigate` when a condition fails.
- [ ] I know this login is still local state — no API yet (Case 13).

---

## Out of scope for this case

- Nested layouts / loaders (React Router data APIs)
- Real auth tokens or cookies
- Data fetching (Case 13)
- Deploy SPA fallback config beyond Vite dev

---

## One-liner for the lead

> “Case 12 is React Router: NavLinks change the URL, Routes pick the screen, `useParams` reads `/users/:name`, and Dashboard redirects to Login when nobody is signed in.”
