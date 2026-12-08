# Case 06 — Conditional Rendering

**Status:** Complete  

**Code:** `src/cases/Case06ConditionalRendering.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 05 — Lists & Keys](./CASE-05.md)

Use this page when explaining Case 06 to a lead engineer.

---

## Goal

Show different UI depending on data:

1. **Ternary** `condition ? <A /> : <B />` — pick one of two UIs.
2. **`&&`** `condition && <Thing />` — show something or nothing.
3. Conditions usually come from **props** or **state**.
4. Be careful with **numbers**: `0 && <X />` renders `0`, so prefer `count > 0`.

---

## What we built

| Piece | Pattern |
|-------|---------|
| `StatusBanner` | Ternary — online vs offline text |
| `SecretPanel` | `&&` — show secret only when unlocked |
| `Inbox` | `count > 0 ? … : …` — safe numeric check |
| `Case06ConditionalRendering` | Owns toggles / unread state |

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case06ConditionalRendering.jsx` | New — Case 06 lesson UI |
| `src/App.jsx` | Active case switched from 05 → 06 |
| `src/App.css` | Status color helpers |
| `docs/cases/CASE-06.md` | This lesson brief |
| `docs/cases/CASE-05.md` | Status → Complete |

---

## Concepts to explain

### Ternary
> “When I need either A or B, I use `isOnline ? <Online /> : <Offline />`. Exactly one branch renders.”

### Logical AND
> “When I need ‘show this or show nothing’, `isUnlocked && <Secret />` is enough. If the left side is false, React skips the right side.”

### Why not `unreadCount && …`?
> “In JavaScript, `0` is falsy, but React will still render the number `0` on screen. So we write `unreadCount > 0 ? … : …` (a real boolean condition).”

### Conditional ≠ hiding with CSS only
> “Conditional rendering means the element may not be in the tree at all. That’s different from always mounting it and setting `display: none`.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 06 on screen.
2. Toggle **online** — show ternary swap.
3. Toggle **lock** — show `&&` reveal / hide.
4. Add unread, then clear — show `> 0` check and “Inbox zero.”
5. Open the file; point at `? :` vs `&&`.
6. Mention the `0 &&` pitfall briefly.
7. Tease next: “Case 07 — `useEffect` for side effects after render.”

**Closing line**
> “Case 06 proves conditional rendering: ternaries choose between UIs, `&&` shows or hides, and numeric checks need an explicit boolean.”

---

## Check yourself

- [ ] I can write a ternary that swaps two UIs.
- [ ] I can show optional UI with `&&`.
- [ ] I know why `0 && <Component />` is a trap.
- [ ] I can drive conditions from state with buttons.
- [ ] I know conditional render can omit nodes from the tree.

---

## FAQ — questions from practice

### What does `condition && <Thing />` mean? / Bunu anlamadım

`&&` means: **if the condition is true, show this; otherwise show nothing.**

JavaScript:
- `false && anything` → `false` (right side skipped)
- `true && anything` → `anything`

In React:

```js
{isUnlocked && (
  <p>Secret: props flow down, state stays local.</p>
)}
```

| `isUnlocked` | Result |
|--------------|--------|
| `true` | The `<p>` appears |
| `false` | Nothing is rendered for that part |

**vs ternary**
- `? :` → pick **one of two** UIs  
- `&&` → show **this or nothing**

**One line:** if the left side is true, render the right-side JSX; if false, omit it.

---

## Out of scope for this case

- `useEffect` (Case 07)
- Animation libraries for enter/exit
- Route-based code splitting
- Early `return null` patterns in depth (same idea as `&&`)

---

## One-liner for the lead

> “Case 06 is conditional rendering: we toggle online/lock/unread state and use `? :` and `&&` so the UI reflects those conditions safely.”
