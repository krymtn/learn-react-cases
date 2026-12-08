# Case 03 — State (`useState`)

**Status:** Complete  

**Code:** `src/cases/Case03State.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 02 — Props](./CASE-02.md)

Use this page when explaining Case 03 to a lead engineer.

---

## Goal

Understand data that changes over time inside a component:

1. **State** is data a component owns and can update.
2. **`useState(initial)`** returns `[value, setValue]`.
3. Calling **`setValue`** schedules a **re-render** with the new value.
4. **Props** = from parent (read-only here). **State** = local and updatable.

---

## What we built

| Piece | What it is |
|-------|------------|
| `Counter` | Owns `count` state — buttons call `setCount` |
| `ActiveToggle` | Receives `name` as a **prop**; owns `isActive` as **state** |
| `Case03State` | Case screen — composes both demos |

**Data ownership:**
```
Case03State
  ├── Counter
  │     └── state: count          ← updated by +1 / Reset
  └── ActiveToggle
        ├── prop: name            ← from parent, read-only
        └── state: isActive       ← toggled by button
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case03State.jsx` | New — Case 03 lesson UI |
| `src/App.jsx` | Active case switched from 02 → 03 |
| `src/App.css` | Button row styles for the demos |
| `docs/cases/CASE-03.md` | This lesson brief |
| `docs/cases/CASE-02.md` | Status → Complete |

---

## Concepts to explain

### Why state (not a normal variable)?
> “If I do `let count = 0` and increment it on click, React doesn’t know anything changed. `useState` tells React: this value matters for the UI — update it and paint again.”

### The `useState` pair
> “`const [count, setCount] = useState(0)` — `count` is the current value, `setCount` is the only supported way to change it. Initial value `0` is used on the first render only.”

### Re-render
> “Click +1 → `setCount(count + 1)` → React calls the component function again with the new state → the paragraph shows the new number. That’s the core loop.”

### Props vs state
> “In `ActiveToggle`, `name` comes from the parent (prop). `isActive` is decided inside this component (state). Props configure you; state is what you remember between interactions.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 03 on screen.
2. Click **+1** a few times, then **Reset** — show count is remembered until reset.
3. Open the file, point at `const [count, setCount] = useState(0)`.
4. Toggle Sam active/inactive — show prop (`name`) stayed fixed while state (`isActive`) flipped.
5. Contrast Case 02: there the parent changed data in code; here the **user** changes data via events.
6. Tease next: “Case 04 — forms, where inputs are usually wired to state.”

**Closing line**
> “Case 03 proves `useState`: the component owns changing data, `setState` triggers re-renders, and props vs state is clear in `ActiveToggle`.”

---

## Check yourself

- [ ] I can explain why a plain `let` won’t update the UI.
- [ ] I know what `useState` returns (value + setter).
- [ ] I can point to what causes a re-render in the counter.
- [ ] I can separate prop vs state in `ActiveToggle`.
- [ ] I know not to mutate state directly (use the setter).

---

## Out of scope for this case

- Controlled form inputs in depth (Case 04)
- Lists updating with keys (Case 05)
- `useEffect` / syncing with outside systems (Case 07)
- Sharing state across distant components (Case 08 — lifting state)

---

## One-liner for the lead

> “Case 03 is `useState`: local data the component can update on interaction, which re-renders the UI — shown with a counter and a prop-vs-state toggle.”
