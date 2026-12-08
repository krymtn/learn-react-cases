# Case 05 — Lists & Keys

**Status:** Complete  

**Code:** `src/cases/Case05ListsAndKeys.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 04 — Events & Forms](./CASE-04.md)

Use this page when explaining Case 05 to a lead engineer.

---

## Goal

Render dynamic collections correctly:

1. Use **`array.map()`** to turn data into a list of elements.
2. Each list sibling needs a **`key`** prop.
3. Prefer a **stable unique id** as the key (not the array index when the list can change).
4. Keys help React **match the same item** across add / remove / reorder.

---

## What we built

| Piece | What it is |
|-------|------------|
| `TaskItem` | One row — shows text + Remove button |
| `Case05ListsAndKeys` | Owns `tasks` state; add / remove / reverse |

**Data flow:**
```
tasks[]  (state)
  └── tasks.map(task =>
        <TaskItem key={task.id} task={task} onRemove={...} />
      )
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case05ListsAndKeys.jsx` | New — Case 05 lesson UI |
| `src/App.jsx` | Active case switched from 04 → 05 |
| `src/App.css` | Task list styles |
| `docs/cases/CASE-05.md` | This lesson brief |
| `docs/cases/CASE-04.md` | Status → Complete |

---

## Concepts to explain

### `map` → list of elements
> “`tasks.map(...)` returns an array of React elements. React knows how to render that array as siblings in the UI.”

### Why `key`?
> “When the list changes, React needs to know which item is which. `key` is that identity — not shown on screen, used for reconciliation.”

### Stable id, not index
> “`key={task.id}` stays with that task even if we reverse or remove a middle item. `key={index}` breaks when order changes — React may reuse the wrong DOM node (e.g. inputs keeping the wrong text).”

### Key goes on the element in the `map`
> “Put `key` on the outermost element returned from `map` — here `TaskItem`. Not inside the child as a substitute for a normal prop unless you pass it yourself.”

### Updating list state immutably
> “Add with `[...tasks, newItem]`, remove with `filter`, reverse with a copy `[...tasks].reverse()` — don’t mutate the existing array in place.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 05 on screen.
2. Point at `tasks.map` and `key={task.id}`.
3. **Add** a task — new id, new row.
4. **Remove** a middle task — other rows keep their identity.
5. **Reverse order** — same items, new order; ids (keys) still correct.
6. Mention: “If we had used `key={index}` with inputs inside rows, reverse would look buggy.”
7. Tease next: “Case 06 — conditional rendering (`? :`, `&&`) for show/hide UI.”

**Closing line**
> “Case 05 proves lists and keys: `map` builds the UI from an array, and stable ids keep React’s identity tracking correct when the list changes.”

---

## Check yourself

- [ ] I can render a list with `.map()`.
- [ ] I know every list sibling needs a `key`.
- [ ] I prefer unique ids over index when the list can change.
- [ ] I can add/remove items without mutating the array in place.
- [ ] I know `key` is for React, not for display styling.

---

## FAQ — questions from practice

### Where does `key` go?

On the element you return **from** `map`:

```js
{tasks.map((task) => (
  <TaskItem key={task.id} task={task} onRemove={handleRemove} />
))}
```

Not as a replacement for `id` inside the child’s props unless you pass `id` yourself — `key` is special and consumed by React.

### Why not `key={index}`?

Index keys are OK only for **static** lists that never reorder, insert in the middle, or filter.

If you reverse or remove item 0:
- Index `0` now points at a **different** item
- React may reuse the old component instance / DOM for the wrong data

That’s why this case uses `task.id`.

### Why `[...tasks]` before `reverse()`?

`array.reverse()` mutates the original array. Spreading first makes a copy, then reverses the copy — React state updates should use a **new** array reference.

```js
setTasks([...tasks].reverse())
```

---

## Out of scope for this case

- Virtualized long lists
- `useEffect` fetching list data (Case 07)
- Complex conditional UI patterns (Case 06)
- Global state for shared lists

---

## One-liner for the lead

> “Case 05 is lists and keys: we `map` an array of tasks into components and use stable `task.id` keys so add, remove, and reverse keep the right identity.”
