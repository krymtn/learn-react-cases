# Case 10 — `useReducer`

**Status:** Complete  

**Phase:** React 102 (intermediate)  
**Code:** `src/cases/Case10UseReducer.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 09 — Custom hooks](./CASE-09.md), [Case 03 — State](./CASE-03.md)

Use this page when explaining Case 10 to a lead engineer.

---

## Goal

Manage related state updates through **actions**, not many separate `setX` calls:

1. **`useReducer(reducer, initialState)`** returns `[state, dispatch]`.
2. A **reducer** is `(state, action) => nextState` — pure, no fetch/timers inside.
3. **`dispatch({ type: '...' })`** describes *what happened*; the reducer decides *how state changes*.
4. Prefer it when updates are complex, related fields move together, or you have a **status machine** (idle → submitting → success/error).

---

## What we built

| Piece | Role |
|-------|------|
| `counterReducer` | Simple actions: `increment` / `decrement` / `reset` |
| `CounterDemo` | Shows dispatch → new count |
| `loginReducer` | Status machine for a fake login form |
| `FakeLoginDemo` | Form fields + submit; async check *outside* the reducer |

**Flow (fake login):**
```
dispatch(set_field) → update email/password
dispatch(submit)    → status: submitting
[setTimeout outside]
dispatch(success | fail) → status + error
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case10UseReducer.jsx` | New — Case 10 lesson UI |
| `src/App.jsx` | Active case switched from 09 → 10 |
| `docs/cases/CASE-10.md` | This lesson brief |
| `docs/cases/CASE-09.md` | Status → Complete |
| `SETUP.md` / `README.md` | Case 10 Active |

---

## Concepts to explain

### Why not only `useState`?
> “One or two values: `useState` is fine. Many related updates or clear steps (idle → loading → done): a reducer keeps the transitions in one place.”

### Action vs state
> “The button doesn’t set `count` directly. It says `{ type: 'increment' }`. The reducer is the single place that knows how count changes.”

### Keep reducers pure
> “No `setTimeout` or `fetch` inside the reducer. Do async work in the event handler, then `dispatch` success or fail.”

### Link to login
> “The fake login is a tiny status machine — same idea you’d use before Context/Router for a real auth UI.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 10 on screen.
2. Counter: +1 / −1 / Reset — point at `dispatch({ type: ... })`.
3. Fake login: short password → error; ≥ 6 chars → success → Log out.
4. Open the file: show `switch (action.type)` in both reducers.
5. Emphasize: timer lives in `handleSubmit`, not in `loginReducer`.

**Closing line**
> “Case 10 proves `useReducer`: you dispatch actions, a pure reducer computes the next state, and complex flows stay readable.”

---

## Check yourself

- [ ] I can write a reducer with a `switch` on `action.type`.
- [ ] I know `dispatch` describes events; the reducer updates state.
- [ ] I keep async work outside the reducer.
- [ ] I can say when I’d pick `useReducer` over several `useState`s.
- [ ] I see how a login status machine maps to actions.

---

## Out of scope for this case

- Redux / Zustand
- React Context (Case 11)
- Real API auth
- React Router (Case 12)

---

## One-liner for the lead

> “Case 10 is `useReducer`: a counter and a fake-login status machine show how `dispatch(action)` plus a pure reducer replace scattered `setState` for related updates.”
