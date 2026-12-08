# Case 08 — Lifting state

**Status:** Complete  

**Code:** `src/cases/Case08LiftingState.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 07 — useEffect](./CASE-07.md)

Use this page when explaining Case 08 to a lead engineer.

---

## Goal

Share data between sibling components the React way:

1. If two children need the same data, **lift state** to their closest common parent.
2. Parent **owns** the state; children get **values + callbacks** as props.
3. Data still flows **down**; user actions notify the parent (**up** via callbacks).
4. Lifting state is a **pattern**, not a new hook.

---

## What we built

| Piece | Role |
|-------|------|
| `Case08LiftingState` | Parent — owns `celsius` |
| `TemperatureInput` | Child — controlled input via `value` + `onChange` props |
| `BoilingVerdict` | Child — reads `celsius`, no local temperature state |

**Data flow:**
```
Case08LiftingState  (celsius state)
  ├── TemperatureInput (C)   value + onChange → setCelsius
  ├── TemperatureInput (F)   derived display + onChange → convert → setCelsius
  └── BoilingVerdict         reads celsius
```

One source of truth → both inputs and the verdict stay in sync.

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case08LiftingState.jsx` | New — Case 08 lesson UI |
| `src/App.jsx` | Active case switched from 07 → 08 |
| `docs/cases/CASE-08.md` | This lesson brief |
| `docs/cases/CASE-07.md` | Status → Complete |

---

## Concepts to explain

### Why lift?
> “If Celsius and Fahrenheit each kept their own `useState`, they’d drift apart. Shared UI needs a shared owner — the parent.”

### Down / up
> “Props go down: `value={celsius}`. Events go up: `onChange={handleCelsiusChange}` calls `setCelsius` in the parent. Children don’t mutate parent state directly.”

### Derived values
> “Fahrenheit is computed from `celsius` on each render. We don’t store both unless we must — one source of truth, derive the rest.”

### Not Context / Redux yet
> “Lifting to the nearest parent is enough for close siblings. Global stores come later when the tree gets deep and prop-drilling hurts.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 08 on screen.
2. Change Celsius — Fahrenheit and verdict update together.
3. Change Fahrenheit — Celsius and verdict update (conversion in the parent handler).
4. Open the file: point at `celsius` in the parent only.
5. Contrast: “Before lifting, each input would own state and fight. Now one state drives three UIs.”
6. Curriculum wrap: Cases 01–08 cover components → props → state → events → lists → conditionals → effects → shared state.

**Closing line**
> “Case 08 proves lifting state: the parent owns `celsius`, children are controlled via props, and siblings stay in sync without duplicating state.”

---

## Check yourself

- [ ] I know when to lift state (siblings need the same data).
- [ ] I can point to the single source of truth in this case.
- [ ] I pass values down and notify the parent via callbacks.
- [ ] I can derive Fahrenheit from Celsius instead of storing both.
- [ ] I know this is a pattern, not a new API.

---

## Out of scope for this case

- React Context
- Redux / Zustand / other stores
- Deep prop-drilling refactors
- Forms with many fields (Formik, RHF, etc.)

---

## One-liner for the lead

> “Case 08 is lifting state: one `celsius` value in the parent drives Celsius/Fahrenheit inputs and a boiling verdict so siblings stay synchronized through props.”
