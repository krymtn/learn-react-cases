# Case 09 — Custom hooks

**Status:** Complete  

**Phase:** React 102 (intermediate)  
**Code:** `src/cases/Case09CustomHooks.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 08 — Lifting state](./CASE-08.md), [Case 07 — useEffect](./CASE-07.md)

Use this page when explaining Case 09 to a lead engineer.

---

## Goal

Reuse stateful logic without copying and pasting hooks:

1. A **custom hook** is a function whose name starts with **`use`**.
2. It can call `useState`, `useEffect`, and other hooks.
3. It shares **logic**, not UI — components still render their own markup.
4. Each call to the hook gets **its own** state (not a global singleton).

---

## What we built

| Piece | Role |
|-------|------|
| `useToggle` | Custom hook — `[value, toggle]` around boolean `useState` |
| `useDocumentTitle` | Custom hook — Case 07 title sync + cleanup, packaged |
| `NotificationsPanel` | Uses `useToggle` for open/closed |
| `DarkModeSwitch` | Uses `useToggle` again — **separate** state |
| `Case09CustomHooks` | Case screen + title input wired to `useDocumentTitle` |

**Idea:**
```
useToggle ──► NotificationsPanel  (own open state)
         └─► DarkModeSwitch       (own dark state)

useDocumentTitle(title) ──► browser tab
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case09CustomHooks.jsx` | New — Case 09 lesson UI |
| `src/App.jsx` | Active case switched from 08 → 09; brand → learn-react-cases / 102 |
| `docs/cases/CASE-09.md` | This lesson brief |
| `docs/cases/CASE-08.md` | Status → Complete |
| `SETUP.md` / `README.md` | Repo rename + Phase 1 / Phase 2 tables |

---

## Concepts to explain

### Why custom hooks?
> “Two panels both needed boolean flip logic. Copy-pasting `useState` + toggle is fine once; a hook keeps the pattern in one place.”

### `use` prefix
> “React’s rule: if the function calls hooks, its name must start with `use`. That lets linting and the Rules of Hooks apply.”

### Isolated state
> “Notifications and Dark mode both call `useToggle`, but toggling one does not flip the other. Same hook function, separate state per call.”

### Logic vs UI
> “The hook returns data and helpers. Each component still decides buttons and labels. Hooks are not components.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 09 on screen.
2. Open Notifications — Appearance stays closed (independent state).
3. Toggle theme — notifications stay put.
4. Change the title input — browser tab updates (`useDocumentTitle`).
5. Open the file: point at `function useToggle` and the two call sites.
6. Link back: “Case 07 taught the effect; Case 09 packages that kind of logic for reuse.”

**Closing line**
> “Case 09 proves custom hooks: name it `use...`, call other hooks inside, reuse the logic while each consumer keeps its own state.”

---

## Check yourself

- [ ] I know a custom hook shares logic, not JSX.
- [ ] I can explain why the name must start with `use`.
- [ ] I know two `useToggle()` calls do not share state.
- [ ] I can turn a repeated `useState`/`useEffect` pattern into a hook.
- [ ] I see how this builds on Cases 03 and 07.

---

## Out of scope for this case

- Publishing a hooks library
- `useReducer` / Context (Cases 10–11)
- Data-fetching hooks (Case 13)
- React Query / SWR

---

## One-liner for the lead

> “Case 09 is custom hooks: `useToggle` and `useDocumentTitle` wrap reusable stateful logic so components share the pattern without duplicating hooks or UI.”
