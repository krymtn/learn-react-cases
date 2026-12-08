# Case 11 — Context

**Status:** Complete  

**Phase:** React 102 (intermediate)  
**Code:** `src/cases/Case11Context.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 10 — useReducer](./CASE-10.md), [Case 08 — Lifting state](./CASE-08.md)

Use this page when explaining Case 11 to a lead engineer.

---

## Goal

Share data with nested components **without prop drilling**:

1. **`createContext`** makes a context object.
2. **`<Provider value={...}>`** publishes the current value to descendants.
3. **`useContext(MyContext)`** (or a small `useTheme` / `useAuth` wrapper) reads it.
4. Middle components don’t need props they never use.
5. Use Context for **app-wide** concerns (theme, auth user, locale) — not every local UI state.

---

## What we built

| Piece | Role |
|-------|------|
| `ThemeContext` + `ThemeProvider` | Holds `theme` + `toggleTheme`; sets `data-theme` on a wrapper |
| CSS `.theme-scope[data-theme]` | Swaps CSS variables (colors) for light/dark |
| `PanelShell` | Middle layer — no theme props |
| `ThemeStatus` / `ThemeToggle` | Deep consumers via `useTheme` |
| `AuthContext` + `AuthProvider` | Holds `user` + `login` / `logout` |
| `AuthGreeting` / `AuthActions` | Consumers via `useAuth` |

**Idea:**
```
ThemeProvider  value={{ theme, toggleTheme }}
  └── PanelShell          ← no theme prop
        ├── ThemeStatus   ← useTheme()
        └── ThemeToggle   ← useTheme()
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case11Context.jsx` | New — Case 11 lesson UI |
| `src/App.jsx` | Active case switched from 10 → 11 |
| `docs/cases/CASE-11.md` | This lesson brief |
| `docs/cases/CASE-10.md` | Status → Complete |
| `SETUP.md` / `README.md` | Case 11 Active |

---

## Concepts to explain

### vs lifting state
> “Case 08 lifts state to a parent and passes props down. That’s right for nearby siblings. Context helps when many distant children need the same value and prop chains get noisy.”

### Provider + consumer
> “Only descendants inside the Provider see the value. Outside it, `useTheme` throws — that mistake is loud on purpose.”

### Custom hook wrappers
> “`useTheme` / `useAuth` hide `useContext` and the null check. Call sites stay clean; Case 09’s custom-hook idea shows up again.”

### Don’t overuse
> “Local form state still belongs in `useState` / `useReducer`. Context is for shared app data, not every button.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 11 on screen.
2. Toggle theme — status updates; note `PanelShell` has no theme prop.
3. Sign in as Ada / log out — greeting and buttons stay in sync via `AuthContext`.
4. Open the file: point at `Provider value={...}` and `useContext`.
5. Contrast: “Without Context we’d pass `theme` through every parent.”

**Closing line**
> “Case 11 proves Context: Provider publishes shared values; deep children read them with `useContext` without prop drilling.”

---

## Check yourself

- [ ] I can create a context, wrap a Provider, and consume with `useContext`.
- [ ] I know when Context beats lifting + props (deep / many consumers).
- [ ] I know when *not* to use Context (local UI state).
- [ ] I can wrap `useContext` in a small custom hook with a guard.
- [ ] I see how this prepares for app-wide auth before Router (Case 12).

---

## Out of scope for this case

- Redux / Zustand
- React Router (Case 12)
- Real API sessions
- Optimizing re-renders (`memo`, splitting contexts)

---

## One-liner for the lead

> “Case 11 is Context: theme and auth demos show Provider + `useContext` so nested UI reads shared state without threading props through middle components.”
