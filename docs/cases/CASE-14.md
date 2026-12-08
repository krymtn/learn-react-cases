# Case 14 — Refs (`useRef`)

**Status:** Active  
**Phase:** React 102 (intermediate)  
**Code:** `src/cases/Case14UseRef.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 03 — State](./CASE-03.md), [Case 04 — Events & forms](./CASE-04.md)

Use this page when explaining Case 14 to a lead engineer.

---

## Goal

Hold a value that **survives re-renders** without **causing** a re-render:

1. **`useRef(initial)`** returns `{ current: initial }`.
2. Changing **`ref.current`** does not call `setState` and does not redraw.
3. **`ref={inputRef}`** on a DOM node makes `inputRef.current` that element (focus, read value).
4. Use **state** when the screen must update. Use a **ref** for DOM access or a silent tally.

---

## What we built

| Piece | Role |
|-------|------|
| `FocusDemo` | `inputRef.current.focus()` — DOM access |
| `UncontrolledDemo` | Input is not controlled; submit reads `nameRef.current.value` |
| `RefVsStateDemo` | `+1 ref` is invisible until **Reveal**; `+1 state` updates immediately |

**Box:**
```
const refClicks = useRef(0)
refClicks.current += 1   // stored, no re-render
setRevealed(refClicks.current)  // state update → screen shows the number
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case14UseRef.jsx` | New — Case 14 lesson UI |
| `src/App.jsx` | Active case switched from 13 → 14 |
| `docs/cases/CASE-14.md` | This lesson brief |
| `docs/cases/CASE-13.md` | Status → Complete |
| `SETUP.md` / `README.md` | Case 14 Active — Phase 2 cases 09–14 done |

---

## Concepts to explain

### Not state
> “`useState` is for data the UI shows. `useRef` is a mutable box. React ignores writes to `.current` when deciding to re-render.”

### DOM ref
> “`ref={inputRef}` runs after the input is on the page. `inputRef.current` is the real DOM node, so `.focus()` works without a state flag.”

### Uncontrolled input
> “Case 04 kept every keystroke in state (`value` + `onChange`). Here the browser owns the text. We read it once, on submit.”

### Reveal
> “`+1 ref` really increments. The paragraph stays put because nothing called `setState`. Reveal copies the ref into state so React draws it.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 14.
2. Click **Focus input** — the cursor jumps into the field. No state involved.
3. Type in the uncontrolled input and **Read value** — text appears only after submit.
4. Click **+1 ref** several times — the ref tally does not move.
5. Click **Reveal ref** — the stored count shows up.
6. Click **+1 state** — that number moves on every click.
7. Open the file: point at `useRef(null)` vs `useRef(0)` and `.current`.

**Closing line**
> “Case 14 proves refs: a stable `.current` box for DOM nodes and silent values, while state stays the thing that redraws the screen.”

---

## Check yourself

- [ ] I can point a ref at an input and call `.focus()`.
- [ ] I know updating `ref.current` does not re-render.
- [ ] I can read an uncontrolled input on submit.
- [ ] I can say when to pick state instead of a ref.
- [ ] I know a ref is not a replacement for Context or a store.

---

## Out of scope for this case

- `forwardRef` / `useImperativeHandle`
- Storing timers for cleanup (possible, not this demo)
- React Query, Redux, TypeScript

---

## One-liner for the lead

> “Case 14 is `useRef`: focus a DOM node, read an uncontrolled input, and keep a click tally that does not re-render until we copy it into state.”
